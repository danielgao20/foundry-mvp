'use client';

import { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Download } from 'lucide-react';

interface DataTableProps {
  datasetId: string;
}

interface TableData {
  data: any[];
  total: number;
  page: number;
  limit: number;
}

export default function DataTable({ datasetId }: DataTableProps) {
  const [tableData, setTableData] = useState<TableData | null>(null);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const [searchTerm, setSearchTerm] = useState('');

  const fetchData = async (page: number = 1) => {
    setLoading(true);
    try {
      const response = await fetch(`http://localhost:3001/api/datasets/${datasetId}/data?page=${page}&limit=50`);
      const data = await response.json();
      setTableData(data);
    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (datasetId) {
      fetchData(currentPage);
    }
  }, [datasetId, currentPage]);

  const handlePageChange = (newPage: number) => {
    setCurrentPage(newPage);
  };

  const filteredData = tableData?.data.filter(row => {
    if (!searchTerm) return true;
    return Object.values(row).some(value => 
      String(value).toLowerCase().includes(searchTerm.toLowerCase())
    );
  }) || [];

  if (loading) {
    return (
      <div className="foundry-card p-6">
        <div className="animate-pulse">
          <div className="h-4 bg-gray-200 rounded w-1/4 mb-4"></div>
          <div className="space-y-3">
            {[...Array(5)].map((_, i) => (
              <div key={i} className="h-4 bg-gray-200 rounded"></div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (!tableData || tableData.data.length === 0) {
    return (
      <div className="foundry-card p-6 text-center">
        <p className="text-foundry-text-muted">No data available</p>
      </div>
    );
  }

  const columns = Object.keys(tableData.data[0] || {});

  return (
    <div className="foundry-card">
      <div className="p-6 border-b border-foundry-border">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-foundry-text">Dataset Preview</h2>
          <button className="foundry-button flex items-center space-x-2">
            <Download className="w-4 h-4" />
            <span>Export</span>
          </button>
        </div>
        
        <div className="flex items-center space-x-4">
          <input
            type="text"
            placeholder="Search data..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="foundry-input px-4 py-2 text-sm"
          />
          <span className="text-sm text-foundry-text-muted">
            Showing {filteredData.length} of {tableData.total} rows
          </span>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="foundry-table w-full">
          <thead>
            <tr>
              {columns.map((column) => (
                <th
                  key={column}
                  className="px-6 py-3 text-left"
                >
                  {column}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filteredData.map((row, index) => (
              <tr key={index}>
                {columns.map((column) => (
                  <td
                    key={column}
                    className="px-6 py-4 whitespace-nowrap text-sm"
                  >
                    {row[column] || '-'}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="px-6 py-4 border-t border-foundry-border">
        <div className="flex items-center justify-between">
          <div className="text-sm text-foundry-text-muted">
            Page {currentPage} of {Math.ceil(tableData.total / 50)}
          </div>
          
          <div className="flex items-center space-x-2">
            <button
              onClick={() => handlePageChange(currentPage - 1)}
              disabled={currentPage === 1}
              className="foundry-button-secondary p-2 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            
            <button
              onClick={() => handlePageChange(currentPage + 1)}
              disabled={currentPage >= Math.ceil(tableData.total / 50)}
              className="foundry-button-secondary p-2 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
