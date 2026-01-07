
import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { MarketTrend } from '../types';

const data: MarketTrend[] = [
  { month: 'Jan', price: 45000 },
  { month: 'Feb', price: 46200 },
  { month: 'Mar', price: 45800 },
  { month: 'Apr', price: 47000 },
  { month: 'May', price: 48500 },
  { month: 'Jun', price: 49000 },
  { month: 'Jul', price: 51000 },
];

const TrendChart: React.FC = () => {
  return (
    <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
      <h3 className="text-lg font-bold text-slate-800 mb-4">Rental Price Index (Nairobi Average)</h3>
      <div className="h-[300px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
            <XAxis dataKey="month" stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
            <YAxis stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(val) => `KSh ${val/1000}k`} />
            <Tooltip 
              contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
              formatter={(value: number) => [`KSh ${value.toLocaleString()}`, 'Avg. Rent']}
            />
            <Line 
              type="monotone" 
              dataKey="price" 
              stroke="#059669" 
              strokeWidth={3} 
              dot={{ r: 4, fill: '#059669' }} 
              activeDot={{ r: 6 }} 
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default TrendChart;
