import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Gamepad2, Newspaper, Calendar } from "lucide-react";
import { format } from "date-fns";

export default function RecentActivity({ recentGames, recentNews, loading }) {
  return (
    <div className="grid md:grid-cols-2 gap-6">
      {/* Recent Games */}
      <Card className="bg-gray-800/50 border-gray-700">
        <CardHeader>
          <CardTitle className="text-white flex items-center gap-2">
            <Gamepad2 className="w-5 h-5" />
            Recent Games
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {loading ? (
              <div className="text-center py-8 text-gray-400">Loading...</div>
            ) : recentGames.length === 0 ? (
              <div className="text-center py-8 text-gray-400">No games yet</div>
            ) : (
              recentGames.map((game) => (
                <div key={game.id} className="flex items-center justify-between p-3 bg-gray-700/30 rounded-lg">
                  <div>
                    <div className="font-medium text-white">{game.title}</div>
                    <div className="text-sm text-gray-400 flex items-center gap-2">
                      <Calendar className="w-3 h-3" />
                      {format(new Date(game.created_date), 'MMM d, yyyy')}
                    </div>
                  </div>
                  <Badge variant="outline" className="text-purple-300 border-purple-500/50">
                    {game.status?.replace('_', ' ')}
                  </Badge>
                </div>
              ))
            )}
          </div>
        </CardContent>
      </Card>

      {/* Recent News */}
      <Card className="bg-gray-800/50 border-gray-700">
        <CardHeader>
          <CardTitle className="text-white flex items-center gap-2">
            <Newspaper className="w-5 h-5" />
            Recent News
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {loading ? (
              <div className="text-center py-8 text-gray-400">Loading...</div>
            ) : recentNews.length === 0 ? (
              <div className="text-center py-8 text-gray-400">No news posts yet</div>
            ) : (
              recentNews.map((post) => (
                <div key={post.id} className="flex items-center justify-between p-3 bg-gray-700/30 rounded-lg">
                  <div>
                    <div className="font-medium text-white line-clamp-1">{post.title}</div>
                    <div className="text-sm text-gray-400 flex items-center gap-2">
                      <Calendar className="w-3 h-3" />
                      {format(new Date(post.created_date), 'MMM d, yyyy')}
                    </div>
                  </div>
                  <Badge 
                    variant="outline" 
                    className={post.published ? "text-green-300 border-green-500/50" : "text-yellow-300 border-yellow-500/50"}
                  >
                    {post.published ? 'Published' : 'Draft'}
                  </Badge>
                </div>
              ))
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}