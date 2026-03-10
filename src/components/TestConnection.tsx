// src/components/TestConnection.tsx
import { useEffect, useState } from 'react';
import { apiService } from '@/services/api';
import { Button } from '@/components/ui/button';

const TestConnection = () => {
  const [status, setStatus] = useState<string>('Checking...');
  const [colleges, setColleges] = useState<any[]>([]);

  const testConnection = async () => {
    try {
      setStatus('Testing connection...');
      const health = await apiService.healthCheck();
      setStatus(`API Health: ${health.status}`);
      
      // Test colleges endpoint
      const collegesData = await apiService.getColleges();
      setColleges(collegesData.colleges.slice(0, 3)); // Show first 3 colleges
    } catch (error) {
      setStatus(`Error: ${error.message}`);
      console.error('Connection test failed:', error);
    }
  };

  useEffect(() => {
    testConnection();
  }, []);

  return (
    <div className="p-4 border rounded-lg">
      <h2 className="text-lg font-bold mb-2">API Connection Test</h2>
      <p className="mb-2">Status: {status}</p>
      <Button onClick={testConnection} className="mb-4">
        Test Again
      </Button>
      
      {colleges.length > 0 && (
        <div>
          <h3 className="font-semibold mb-2">Sample Colleges:</h3>
          {colleges.map(college => (
            <div key={college.id} className="mb-2 p-2 border rounded">
              <p>{college.name}</p>
              <p className="text-sm text-gray-600">{college.courses.join(', ')}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default TestConnection;