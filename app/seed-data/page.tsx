'use client';

import { useState } from 'react';

export default function SeedPage() {
  const [status, setStatus] = useState('');
  const [loading, setLoading] = useState(false);

  const seedDatabase = async () => {
    setLoading(true);
    setStatus('Seeding database...');

    try {
      const response = await fetch('/api/seed', { method: 'POST' });
      const data = await response.json();

      if (data.success) {
        setStatus('✅ Success! Database seeded with demo data. Go back to the dashboard to see it!');
      } else {
        setStatus(`❌ Error: ${data.error}`);
      }
    } catch (error) {
      setStatus(`❌ Failed to seed: ${error}`);
    }

    setLoading(false);
  };

  return (
    <div style={{
      padding: '40px',
      maxWidth: '600px',
      margin: '0 auto',
      fontFamily: 'system-ui, sans-serif'
    }}>
      <h1 style={{ fontSize: '32px', marginBottom: '20px' }}>🌱 Seed Demo Data</h1>

      <p style={{ marginBottom: '20px', color: '#666' }}>
        Click the button below to populate your TrafficBot Pro database with demo data for screenshots:
      </p>

      <ul style={{ marginBottom: '30px', lineHeight: '1.8', color: '#666' }}>
        <li>✅ 3 campaigns</li>
        <li>✅ 15 posts with engagement metrics</li>
        <li>✅ 30 days of analytics data</li>
        <li>✅ 6 influencers</li>
        <li>✅ 4 revenue streams ($30K+ tracked)</li>
        <li>✅ Platform connections</li>
      </ul>

      <button
        onClick={seedDatabase}
        disabled={loading}
        style={{
          background: loading ? '#999' : '#0070f3',
          color: 'white',
          border: 'none',
          padding: '12px 24px',
          fontSize: '16px',
          borderRadius: '6px',
          cursor: loading ? 'not-allowed' : 'pointer',
          fontWeight: '500'
        }}
      >
        {loading ? 'Seeding...' : 'Seed Database'}
      </button>

      {status && (
        <div style={{
          marginTop: '20px',
          padding: '16px',
          background: status.includes('✅') ? '#d4edda' : '#f8d7da',
          border: `1px solid ${status.includes('✅') ? '#c3e6cb' : '#f5c6cb'}`,
          borderRadius: '6px',
          color: status.includes('✅') ? '#155724' : '#721c24'
        }}>
          {status}
        </div>
      )}

      <div style={{ marginTop: '30px', padding: '16px', background: '#f8f9fa', borderRadius: '6px' }}>
        <strong>After seeding:</strong>
        <ol style={{ marginTop: '10px', lineHeight: '1.8' }}>
          <li>Go back to the homepage</li>
          <li>Click the &quot;Dashboard&quot; tab</li>
          <li>You&apos;ll see all the demo data</li>
          <li>Take your screenshots!</li>
        </ol>
      </div>
    </div>
  );
}
