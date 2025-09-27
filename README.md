# Foundry MVP

A simple data platform inspired by Palantir Foundry, built with Next.js, Tailwind CSS, and Express.

## Features

- **Data Upload**: Drag-and-drop CSV file upload
- **Dataset Management**: View and manage uploaded datasets
- **Data Preview**: Interactive table view with search and pagination
- **Analytics**: Basic data analytics with charts and statistics
- **Palantir-style UI**: Clean, professional interface

## Tech Stack

- **Frontend**: Next.js 14, React, Tailwind CSS
- **Backend**: Express.js, Node.js
- **Charts**: Chart.js, React-ChartJS-2
- **Icons**: Lucide React

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm install
```

2. Start the backend server:
```bash
npm run server
```

3. In a new terminal, start the frontend:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## Usage

1. **Upload Data**: Click "Upload" in the sidebar and drag/drop a CSV file
2. **View Datasets**: Browse uploaded datasets in the main dashboard
3. **Analyze Data**: Click on a dataset to view analytics and data preview
4. **Explore**: Use the search functionality and pagination to explore your data

## API Endpoints

- `GET /api/datasets` - List all datasets
- `POST /api/upload` - Upload a CSV file
- `GET /api/datasets/:id/data` - Get dataset data with pagination
- `GET /api/datasets/:id/analytics` - Get dataset analytics

## Project Structure

```
foundry-mvp/
├── app/                    # Next.js app directory
│   ├── globals.css        # Global styles
│   ├── layout.tsx         # Root layout
│   └── page.tsx           # Main page
├── components/            # React components
│   ├── Analytics.tsx      # Analytics dashboard
│   ├── DataTable.tsx      # Data table viewer
│   ├── DatasetCard.tsx    # Dataset card component
│   ├── FileUpload.tsx     # File upload component
│   ├── Header.tsx         # Top header
│   └── Sidebar.tsx        # Navigation sidebar
├── server/                # Express backend
│   └── index.js           # API server
└── uploads/               # Uploaded files (auto-created)
```

## Development

The project uses:
- **TypeScript** for type safety
- **Tailwind CSS** for styling
- **Chart.js** for data visualization
- **Multer** for file uploads
- **CSV Parser** for data processing

## License

MIT
