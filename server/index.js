const express = require('express');
const multer = require('multer');
const csv = require('csv-parser');
const fs = require('fs');
const path = require('path');
const cors = require('cors');

const app = express();
const PORT = 3001;

// Middleware
app.use(cors());
app.use(express.json());

// Configure multer for file uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    const uploadDir = 'uploads/';
    if (!fs.existsSync(uploadDir)) {
      fs.mkdirSync(uploadDir, { recursive: true });
    }
    cb(null, uploadDir);
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + '-' + file.originalname);
  }
});

const upload = multer({ storage });

// In-memory data store (in production, use a database)
let datasets = [];
let dataCache = {};

// Routes
app.get('/api/datasets', (req, res) => {
  res.json(datasets);
});

app.post('/api/upload', upload.single('file'), (req, res) => {
  if (!req.file) {
    return res.status(400).json({ error: 'No file uploaded' });
  }

  const filePath = req.file.path;
  const fileName = req.file.originalname;
  const fileId = Date.now().toString();

  // Parse CSV file
  const results = [];
  fs.createReadStream(filePath)
    .pipe(csv())
    .on('data', (data) => results.push(data))
    .on('end', () => {
      // Store dataset info
      const dataset = {
        id: fileId,
        name: fileName,
        size: results.length,
        columns: Object.keys(results[0] || {}),
        uploadDate: new Date().toISOString()
      };

      datasets.push(dataset);
      dataCache[fileId] = results;

      // Clean up uploaded file
      fs.unlinkSync(filePath);

      res.json(dataset);
    })
    .on('error', (error) => {
      console.error('Error parsing CSV:', error);
      res.status(500).json({ error: 'Error parsing CSV file' });
    });
});

app.get('/api/datasets/:id/data', (req, res) => {
  const { id } = req.params;
  const { page = 1, limit = 100 } = req.query;
  
  const data = dataCache[id];
  if (!data) {
    return res.status(404).json({ error: 'Dataset not found' });
  }

  const startIndex = (page - 1) * limit;
  const endIndex = startIndex + parseInt(limit);
  const paginatedData = data.slice(startIndex, endIndex);

  res.json({
    data: paginatedData,
    total: data.length,
    page: parseInt(page),
    limit: parseInt(limit)
  });
});

app.get('/api/datasets/:id/analytics', (req, res) => {
  const { id } = req.params;
  const data = dataCache[id];
  
  if (!data || data.length === 0) {
    return res.status(404).json({ error: 'Dataset not found or empty' });
  }

  const columns = Object.keys(data[0]);
  const analytics = {};

  columns.forEach(column => {
    const values = data.map(row => row[column]).filter(val => val !== '');
    
    // Basic analytics
    analytics[column] = {
      type: isNumeric(values[0]) ? 'numeric' : 'text',
      count: values.length,
      unique: new Set(values).size,
      nullCount: data.length - values.length
    };

    if (analytics[column].type === 'numeric') {
      const numericValues = values.map(Number).filter(n => !isNaN(n));
      if (numericValues.length > 0) {
        analytics[column].min = Math.min(...numericValues);
        analytics[column].max = Math.max(...numericValues);
        analytics[column].avg = numericValues.reduce((a, b) => a + b, 0) / numericValues.length;
      }
    }
  });

  res.json(analytics);
});

function isNumeric(str) {
  return !isNaN(str) && !isNaN(parseFloat(str));
}

app.listen(PORT, () => {
  console.log(`Foundry API server running on port ${PORT}`);
});
