import React, { useEffect, useState } from 'react';
import { getVisitorCount, getOnlineCount } from '../lib/api';

export default function VisitorStats() {
  const [visitors, setVisitors] = useState(null);
  const [online, setOnline] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    getVisitorCount()
      .then(res => setVisitors(res.data.visitors))
      .catch(() => setError('Could not load visitor count'));
    getOnlineCount()
      .then(res => setOnline(res.data.online))
      .catch(() => setError('Could not load online count'));
  }, []);

  if (error) return <div style={{color:'red'}}>Visitor stats error: {error}</div>;

  return (
    <div style={{margin: '1rem 0', padding: '0.5rem', background: '#161a2a', color: '#fff', borderRadius: 8, display: 'inline-block'}}>
      <span>Visitors: <b>{visitors ?? '…'}</b></span>
      <span style={{marginLeft: 16}}>Online: <b>{online ?? '…'}</b></span>
    </div>
  );
}
