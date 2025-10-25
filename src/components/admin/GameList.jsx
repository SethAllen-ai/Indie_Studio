import React from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Edit, Trash2, Eye, Star } from "lucide-react";
import { format } from "date-fns";

export default function GameList({ games, loading, onEdit, onDelete }) {
  if (loading) {
    return (
      <div className="flex justify-center py-20">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-500"></div>
      </div>
    );
  }

  if (games.length === 0) {
    return (
      <Card className="bg-gray-800/50 border-gray-700">
        <CardContent className="text-center py-20">
          <p className="text-gray-400 text-lg">No games yet. Create your first game!</p>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-4">
      {games.map((game) => (
        <Card key={game.id} className="bg-gray-800/50 border-gray-700 hover:border-gray-600 transition-all duration-200">
          <CardContent className="p-6">
            <div className="flex items-start justify-between">
              <div className="flex gap-4 flex-1">
                {/* Game Image */}
                <div className="w-24 h-24 bg-gradient-to-br from-purple-600/20 to-blue-600/20 rounded-lg overflow-hidden flex-shrink-0">
                  {game.hero_image_url ? (
                    <img
                      src={game.hero_image_url}
                      alt={game.title}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center">
                      <Eye className="w-8 h-8 text-purple-400" />
                    </div>
                  )}
                </div>

                {/* Game Info */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-2">
                    <h3 className="text-xl font-bold text-white truncate">{game.title}</h3>
                    {game.featured && (
                      <Star className="w-5 h-5 text-yellow-400 fill-current" />
                    )}
                  </div>
                  
                  <p className="text-gray-300 mb-3 line-clamp-2">{game.description}</p>
                  
                  <div className="flex flex-wrap gap-2 mb-3">
                    <Badge variant="outline" className="text-purple-300 border-purple-500/50">
                      {game.status?.replace('_', ' ')}
                    </Badge>
                    {game.genre && (
                      <Badge variant="outline" className="text-blue-300 border-blue-500/50">
                        {game.genre}
                      </Badge>
                    )}
                    {game.price && (
                      <Badge variant="outline" className="text-green-300 border-green-500/50">
                        ${game.price}
                      </Badge>
                    )}
                  </div>

                  <div className="flex flex-wrap gap-2 text-sm text-gray-400">
                    <span>Created: {format(new Date(game.created_date), 'MMM d, yyyy')}</span>
                    {game.release_date && (
                      <span>• Release: {format(new Date(game.release_date), 'MMM d, yyyy')}</span>
                    )}
                    {game.platform && game.platform.length > 0 && (
                      <span>• Platforms: {game.platform.join(', ')}</span>
                    )}
                  </div>
                </div>
              </div>

              {/* Actions */}
              <div className="flex gap-2 ml-4">
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => onEdit(game)}
                  className="border-gray-600 hover:border-gray-500"
                >
                  <Edit className="w-4 h-4" />
                </Button>
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => onDelete(game.id)}
                  className="border-red-600 text-red-400 hover:border-red-500 hover:text-red-300"
                >
                  <Trash2 className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}