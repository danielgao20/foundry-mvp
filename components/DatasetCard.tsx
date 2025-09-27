'use client';

import { Database, Calendar, BarChart3 } from 'lucide-react';

interface Dataset {
  id: string;
  name: string;
  size: number;
  columns: string[];
  uploadDate: string;
}

interface DatasetCardProps {
  dataset: Dataset;
  onClick: () => void;
}

export default function DatasetCard({ dataset, onClick }: DatasetCardProps) {
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <div
      onClick={onClick}
      className="foundry-card p-4 cursor-pointer hover:bg-gray-50 transition-colors"
    >
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 bg-black rounded flex items-center justify-center">
            <Database className="w-4 h-4 text-white" />
          </div>
          <div>
            <h3 className="font-medium text-foundry-text truncate max-w-48 text-sm">
              {dataset.name}
            </h3>
            <p className="text-xs text-foundry-text-muted">
              {dataset.size.toLocaleString()} rows
            </p>
          </div>
        </div>
      </div>
      
      <div className="space-y-2">
        <div className="flex items-center space-x-2 text-xs text-foundry-text-muted">
          <Calendar className="w-3 h-3" />
          <span>Uploaded {formatDate(dataset.uploadDate)}</span>
        </div>
        
        <div className="flex items-center space-x-2 text-xs text-foundry-text-muted">
          <BarChart3 className="w-3 h-3" />
          <span>{dataset.columns.length} columns</span>
        </div>
        
        <div className="pt-2">
          <div className="flex flex-wrap gap-1">
            {dataset.columns.slice(0, 3).map((column, index) => (
              <span
                key={index}
                className="px-2 py-1 bg-gray-100 text-foundry-text-muted text-xs rounded"
              >
                {column}
              </span>
            ))}
            {dataset.columns.length > 3 && (
              <span className="px-2 py-1 bg-gray-100 text-foundry-text-muted text-xs rounded">
                +{dataset.columns.length - 3} more
              </span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
