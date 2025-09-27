'use client';

import { useState, useEffect } from 'react';
import Sidebar from '../components/Sidebar';
import Header from '../components/Header';
import FileUpload from '../components/FileUpload';
import DatasetCard from '../components/DatasetCard';
import DataTable from '../components/DataTable';
import Analytics from '../components/Analytics';

interface Dataset {
  id: string;
  name: string;
  size: number;
  columns: string[];
  uploadDate: string;
}

export default function Home() {
  const [activeTab, setActiveTab] = useState('datasets');
  const [datasets, setDatasets] = useState<Dataset[]>([]);
  const [selectedDataset, setSelectedDataset] = useState<string | null>(null);
  const [isUploading, setIsUploading] = useState(false);

  useEffect(() => {
    fetchDatasets();
  }, []);

  const fetchDatasets = async () => {
    try {
      const response = await fetch('http://localhost:3001/api/datasets');
      const data = await response.json();
      setDatasets(data);
    } catch (error) {
      console.error('Error fetching datasets:', error);
    }
  };

  const handleFileUpload = async (file: File) => {
    setIsUploading(true);
    const formData = new FormData();
    formData.append('file', file);

    try {
      const response = await fetch('http://localhost:3001/api/upload', {
        method: 'POST',
        body: formData,
      });

      if (response.ok) {
        const newDataset = await response.json();
        setDatasets(prev => [newDataset, ...prev]);
        setActiveTab('datasets');
      } else {
        alert('Error uploading file');
      }
    } catch (error) {
      console.error('Error uploading file:', error);
      alert('Error uploading file');
    } finally {
      setIsUploading(false);
    }
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'datasets':
        return (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h1 className="text-xl font-bold text-foundry-text">Datasets</h1>
              <button
                onClick={() => setActiveTab('upload')}
                className="foundry-button"
              >
                Upload Dataset
              </button>
            </div>
            
            {datasets.length === 0 ? (
              <div className="foundry-card p-12 text-center">
                <div className="text-foundry-text-muted mb-4">
                  <svg className="w-16 h-16 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                </div>
                <h3 className="text-lg font-medium text-foundry-text mb-2">No datasets yet</h3>
                <p className="text-foundry-text-muted mb-4">Upload your first CSV file to get started</p>
                <button
                  onClick={() => setActiveTab('upload')}
                  className="foundry-button"
                >
                  Upload Dataset
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {datasets.map((dataset) => (
                  <DatasetCard
                    key={dataset.id}
                    dataset={dataset}
                    onClick={() => {
                      setSelectedDataset(dataset.id);
                      setActiveTab('analytics');
                    }}
                  />
                ))}
              </div>
            )}
          </div>
        );

      case 'upload':
        return (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h1 className="text-xl font-bold text-foundry-text">Upload Dataset</h1>
              <button
                onClick={() => setActiveTab('datasets')}
                className="foundry-button-secondary"
              >
                ← Back to Datasets
              </button>
            </div>
            <FileUpload onUpload={handleFileUpload} isUploading={isUploading} />
          </div>
        );

      case 'analytics':
        return (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h1 className="text-xl font-bold text-foundry-text">Analytics</h1>
              <div className="flex items-center space-x-4">
                <button
                  onClick={() => setActiveTab('datasets')}
                  className="foundry-button-secondary"
                >
                  ← Back to Datasets
                </button>
                <button
                  onClick={() => setActiveTab('datasets')}
                  className="foundry-button"
                >
                  View Data
                </button>
              </div>
            </div>
            
            {selectedDataset ? (
              <>
                <Analytics datasetId={selectedDataset} />
                <DataTable datasetId={selectedDataset} />
              </>
            ) : (
              <div className="foundry-card p-12 text-center">
                <p className="text-foundry-text-muted">Select a dataset to view analytics</p>
              </div>
            )}
          </div>
        );

      default:
        return (
          <div className="foundry-card p-12 text-center">
            <h2 className="text-xl font-semibold text-foundry-text mb-2">Coming Soon</h2>
            <p className="text-foundry-text-muted">This feature is under development</p>
          </div>
        );
    }
  };

  return (
    <div className="flex h-screen bg-white">
      <Sidebar activeTab={activeTab} onTabChange={setActiveTab} />
      
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header />
        
        <main className="flex-1 overflow-y-auto p-6 bg-white">
          {renderContent()}
        </main>
      </div>
    </div>
  );
}
