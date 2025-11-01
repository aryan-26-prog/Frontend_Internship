import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const data = [
  { name: 'Jan', score: 52 },
  { name: 'Feb', score: 60 },
  { name: 'Mar', score: 73 },
  { name: 'Apr', score: 81 },
  { name: 'May', score: 90 },
];

const PerformanceChart = () => {
  return (
    <div style={{ width: '100%', height: 300, marginTop: 30 }}>
      <ResponsiveContainer>
        <LineChart data={data}>
          <CartesianGrid stroke="#ccc" />
          <XAxis dataKey="name" />
          <YAxis />
          <Tooltip />
          <Line type="monotone" dataKey="score" stroke="#00ffcc" strokeWidth={3} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};

export default PerformanceChart;
