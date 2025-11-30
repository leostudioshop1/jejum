import React from 'react';
import { BarChart, Bar, XAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { FastingSession } from '../types';

interface HistoryChartProps {
  history: FastingSession[];
}

export const HistoryChart: React.FC<HistoryChartProps> = ({ history }) => {
  // Process last 7 entries for the chart
  const data = history.slice(0, 7).reverse().map(session => {
    const durationHours = session.endTime 
      ? (session.endTime - session.startTime) / (1000 * 60 * 60) 
      : 0;
    
    const date = new Date(session.startTime);
    const dayName = date.toLocaleDateString('pt-BR', { weekday: 'short' }).slice(0, 3);
    
    return {
      day: dayName,
      hours: parseFloat(durationHours.toFixed(1)),
      target: session.targetDurationHours,
      success: durationHours >= session.targetDurationHours
    };
  });

  if (data.length === 0) {
    return (
      <div className="h-48 w-full bg-app-card rounded-2xl flex items-center justify-center text-app-subtext">
        Sem histórico ainda
      </div>
    );
  }

  return (
    <div className="w-full bg-app-card p-4 rounded-2xl border border-app-divider">
      <h3 className="text-lg font-semibold mb-4 text-white">Últimos 7 Jejuns</h3>
      <div className="h-48 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data}>
            <XAxis 
              dataKey="day" 
              axisLine={false} 
              tickLine={false} 
              tick={{ fill: '#8E8E93', fontSize: 12 }} 
              dy={10}
            />
            <Tooltip 
              cursor={{ fill: 'rgba(255, 255, 255, 0.05)' }}
              contentStyle={{ backgroundColor: '#1C1C1E', borderRadius: '8px', border: '1px solid #38383A', color: '#fff' }}
              itemStyle={{ color: '#FF9F0A' }}
              formatter={(value: number) => [`${value}h`, 'Duração']}
            />
            <Bar dataKey="hours" radius={[4, 4, 4, 4]}>
              {data.map((entry, index) => (
                <Cell 
                  key={`cell-${index}`} 
                  fill={entry.success ? '#FF9F0A' : '#38383A'} 
                />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};
