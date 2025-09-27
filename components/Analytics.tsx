'use client';

import { useState, useEffect } from 'react';
import { Bar, Doughnut } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement,
} from 'chart.js';

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement
);

interface AnalyticsProps {
  datasetId: string;
}

interface ColumnAnalytics {
  [key: string]: {
    type: 'numeric' | 'text';
    count: number;
    unique: number;
    nullCount: number;
    min?: number;
    max?: number;
    avg?: number;
  };
}

export default function Analytics({ datasetId }: AnalyticsProps) {
  const [analytics, setAnalytics] = useState<ColumnAnalytics | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAnalytics = async () => {
      setLoading(true);
      try {
        const response = await fetch(`http://localhost:3001/api/datasets/${datasetId}/analytics`);
        const data = await response.json();
        setAnalytics(data);
      } catch (error) {
        console.error('Error fetching analytics:', error);
      } finally {
        setLoading(false);
      }
    };

    if (datasetId) {
      fetchAnalytics();
    }
  }, [datasetId]);

  if (loading) {
    return (
      <div className="palantir-card p-6">
        <div className="animate-pulse">
          <div className="h-4 bg-gray-200 rounded w-1/4 mb-4"></div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="h-32 bg-gray-200 rounded"></div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (!analytics) {
    return (
      <div className="palantir-card p-6 text-center">
        <p className="text-gray-500">No analytics available</p>
      </div>
    );
  }

  const numericColumns = Object.entries(analytics).filter(([_, data]) => data.type === 'numeric');
  const textColumns = Object.entries(analytics).filter(([_, data]) => data.type === 'text');

  const numericData = {
    labels: numericColumns.map(([name]) => name),
    datasets: [
      {
        label: 'Average Value',
        data: numericColumns.map(([_, data]) => data.avg || 0),
        backgroundColor: 'rgba(59, 130, 246, 0.5)',
        borderColor: 'rgba(59, 130, 246, 1)',
        borderWidth: 1,
      },
    ],
  };

  const completenessData = {
    labels: ['Complete', 'Missing'],
    datasets: [
      {
        data: [
          Object.values(analytics).reduce((sum, col) => sum + col.count, 0),
          Object.values(analytics).reduce((sum, col) => sum + col.nullCount, 0),
        ],
        backgroundColor: ['rgba(34, 197, 94, 0.5)', 'rgba(239, 68, 68, 0.5)'],
        borderColor: ['rgba(34, 197, 94, 1)', 'rgba(239, 68, 68, 1)'],
        borderWidth: 1,
      },
    ],
  };

  return (
    <div className="space-y-6">
      <div className="palantir-card p-6">
        <h2 className="text-xl font-semibold text-gray-900 mb-6">Dataset Analytics</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="text-center">
            <div className="text-3xl font-bold text-blue-600">
              {Object.keys(analytics).length}
            </div>
            <div className="text-sm text-gray-500">Total Columns</div>
          </div>
          
          <div className="text-center">
            <div className="text-3xl font-bold text-green-600">
              {numericColumns.length}
            </div>
            <div className="text-sm text-gray-500">Numeric Columns</div>
          </div>
          
          <div className="text-center">
            <div className="text-3xl font-bold text-purple-600">
              {textColumns.length}
            </div>
            <div className="text-sm text-gray-500">Text Columns</div>
          </div>
          
          <div className="text-center">
            <div className="text-3xl font-bold text-orange-600">
              {Math.round(
                (Object.values(analytics).reduce((sum, col) => sum + col.count, 0) /
                  (Object.values(analytics).reduce((sum, col) => sum + col.count, 0) +
                    Object.values(analytics).reduce((sum, col) => sum + col.nullCount, 0))) * 100
              )}%
            </div>
            <div className="text-sm text-gray-500">Data Completeness</div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {numericColumns.length > 0 && (
            <div>
              <h3 className="text-lg font-medium text-gray-900 mb-4">Numeric Columns Overview</h3>
              <Bar data={numericData} options={{
                responsive: true,
                plugins: {
                  legend: {
                    position: 'top' as const,
                  },
                  title: {
                    display: false,
                  },
                },
              }} />
            </div>
          )}
          
          <div>
            <h3 className="text-lg font-medium text-gray-900 mb-4">Data Completeness</h3>
            <Doughnut data={completenessData} options={{
              responsive: true,
              plugins: {
                legend: {
                  position: 'bottom' as const,
                },
              },
            }} />
          </div>
        </div>
      </div>

      <div className="palantir-card p-6">
        <h3 className="text-lg font-medium text-gray-900 mb-4">Column Details</h3>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Column
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Type
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Count
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Unique
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Missing
                </th>
                {numericColumns.length > 0 && (
                  <>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Min
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Max
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Avg
                    </th>
                  </>
                )}
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {Object.entries(analytics).map(([column, data]) => (
                <tr key={column}>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                    {column}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    <span className={`px-2 py-1 text-xs rounded-full ${
                      data.type === 'numeric' 
                        ? 'bg-blue-100 text-blue-800' 
                        : 'bg-green-100 text-green-800'
                    }`}>
                      {data.type}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {data.count.toLocaleString()}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {data.unique.toLocaleString()}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {data.nullCount.toLocaleString()}
                  </td>
                  {numericColumns.length > 0 && (
                    <>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        {data.min?.toFixed(2) || '-'}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        {data.max?.toFixed(2) || '-'}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        {data.avg?.toFixed(2) || '-'}
                      </td>
                    </>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
