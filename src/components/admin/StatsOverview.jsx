import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from "recharts";

const monthlyData = [
  { month: 'Jan', games: 2, players: 150, news: 8 },
  { month: 'Feb', games: 3, players: 280, news: 12 },
  { month: 'Mar', games: 2, players: 420, news: 15 },
  { month: 'Apr', games: 4, players: 680, news: 18 },
  { month: 'May', games: 3, players: 920, news: 22 },
  { month: 'Jun', games: 5, players: 1200, news: 25 }
];

export default function StatsOverview() {
  return (
    <Card className="bg-gray-800/50 border-gray-700">
      <CardHeader>
        <CardTitle className="text-white">Performance Overview</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-8">
          {/* Players Growth */}
          <div>
            <h4 className="text-sm font-medium text-gray-400 mb-4">Player Growth</h4>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={monthlyData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                  <XAxis dataKey="month" stroke="#9CA3AF" />
                  <YAxis stroke="#9CA3AF" />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: '#1F2937', 
                      border: '1px solid #374151',
                      borderRadius: '8px',
                      color: '#F9FAFB'
                    }} 
                  />
                  <Line 
                    type="monotone" 
                    dataKey="players" 
                    stroke="#8B5CF6" 
                    strokeWidth={3}
                    dot={{ fill: '#8B5CF6', strokeWidth: 2, r: 4 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Content Activity */}
          <div>
            <h4 className="text-sm font-medium text-gray-400 mb-4">Content Activity</h4>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={monthlyData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                  <XAxis dataKey="month" stroke="#9CA3AF" />
                  <YAxis stroke="#9CA3AF" />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: '#1F2937', 
                      border: '1px solid #374151',
                      borderRadius: '8px',
                      color: '#F9FAFB'
                    }} 
                  />
                  <Bar dataKey="games" fill="#3B82F6" name="Games" />
                  <Bar dataKey="news" fill="#8B5CF6" name="News Posts" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}