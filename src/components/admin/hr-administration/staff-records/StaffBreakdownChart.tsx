"use client"

import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer, Cell, CartesianGrid, Tooltip } from 'recharts';
import { Card, CardContent, CardHeader } from "@/components/ui/card";

interface StaffData {
  name: string;
  value: number;
  color: string;
}

interface LegendItem {
  label: string;
  color: string;
}

const data: StaffData[] = [
  { name: 'Academics', value: 32, color: '#10B981' },
  { name: 'Account', value: 15, color: '#F97316' },
  { name: 'Finance', value: 25, color: '#EF4444' },
  { name: 'Administration', value: 26, color: '#F59E0B' },
  { name: 'Operations', value: 30, color: '#8B5CF6' },
  { name: 'IT', value: 19, color: '#EF4444' },
  { name: 'Maintenance', value: 29, color: '#3B82F6' },
  { name: 'Academics (2)', value: 38, color: '#A855F7' },
  { name: 'Academics (3)', value: 33, color: '#EC4899' }
];

const legendItems: LegendItem[] = [
  { label: 'Academics', color: '#10B981' },
  { label: 'Account', color: '#F97316' },
  { label: 'Finance', color: '#EF4444' },
  { label: 'Administration', color: '#F59E0B' },
  { label: 'Operations', color: '#8B5CF6' },
  { label: 'IT', color: '#EF4444' },
  { label: 'Maintenance', color: '#3B82F6' },
  { label: 'Academics', color: '#A855F7' },
  { label: 'Academics', color: '#EC4899' }
];

// Custom tooltip component
const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-white p-3 border border-gray-200 rounded-lg shadow-lg">
        <p className="font-medium text-gray-900">{`${payload[0].payload.name}`}</p>
        <p className="text-sm text-gray-600">
          <span className="font-medium text-gray-900">{`${payload[0].value}`}</span> staff members
        </p>
      </div>
    );
  }
  return null;
};

export default function StaffBreakdownChart() {
  return (
    <Card className="w-full  bg-white border-0 shadow-sm">
      <CardHeader className="pb-2">
        <div className="flex items-center justify-between ">
          <div className=' max-w-[150px] w-full'>
            <h3 className="text-gray-600 text-xs font-medium mb-1">Staff Breakdown</h3>
            <p className="text-[18px] font-bold text-gray-900">120</p>
          </div>
          <div className="flex flex-wrap gap-3">
            {legendItems.map((item, index) => (
              <div key={index} className="flex items-center gap-1">
                <div 
                  className="w-2 h-2 rounded-full" 
                  style={{ backgroundColor: item.color }}
                />
                <span className="text-xs text-gray-600">{item.label}</span>
              </div>
            ))}
          </div>
        </div>
      </CardHeader>
      <CardContent className="pt-0">
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={data}
              margin={{ top: 20, right: 30, left: 0, bottom: 0 }}
              barCategoryGap="40%"
            >
              <CartesianGrid 
                strokeDasharray="none" 
                stroke="#F3F4F6" 
                horizontal={true} 
                vertical={false}
              />
              <XAxis 
                axisLine={false}
                tickLine={false}
                tick={false}
              />
              <YAxis 
                axisLine={false}
                tickLine={false}
                tick={{ fontSize: 12, fill: '#9CA3AF' }}
                domain={[0, 40]}
                ticks={[0, 10, 20, 30, 40]}
              />
              <Tooltip content={<CustomTooltip />} />
              <Bar 
                dataKey="value" 
                radius={[8, 8, 8, 8]}
                maxBarSize={24}
              >
                {data.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  );
}