import React from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Edit, Trash2, Eye, EyeOff } from "lucide-react";
import { format } from "date-fns";

const categoryColors = {
  development: "bg-blue-600/20 text-blue-300 border-blue-500/50",
  release: "bg-green-600/20 text-green-300 border-green-500/50",
  update: "bg-purple-600/20 text-purple-300 border-purple-500/50",
  community: "bg-pink-600/20 text-pink-300 border-pink-500/50",
  announcement: "bg-orange-600/20 text-orange-300 border-orange-500/50"
};

export default function NewsList({ news, loading, onEdit, onDelete, onTogglePublish }) {
  if (loading) {
    return (
      <div className="flex justify-center py-20">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-500"></div>
      </div>
    );
  }

  if (news.length === 0) {
    return (
      <Card className="bg-gray-800/50 border-gray-700">
        <CardContent className="text-center py-20">
          <p className="text-gray-400 text-lg">No news posts yet. Write your first post!</p>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-4">
      {news.map((post) => (
        <Card key={post.id} className="bg-gray-800/50 border-gray-700 hover:border-gray-600 transition-all duration-200">
          <CardContent className="p-6">
            <div className="flex items-start justify-between">
              <div className="flex gap-4 flex-1">
                {/* Featured Image */}
                <div className="w-24 h-24 bg-gradient-to-br from-purple-600/20 to-blue-600/20 rounded-lg overflow-hidden flex-shrink-0">
                  {post.featured_image_url ? (
                    <img
                      src={post.featured_image_url}
                      alt={post.title}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center">
                      <span className="text-2xl font-bold text-purple-400">
                        {post.title.charAt(0)}
                      </span>
                    </div>
                  )}
                </div>

                {/* Post Info */}
                <div className="flex-1 min-w-0">
                  <h3 className="text-xl font-bold text-white mb-2 truncate">{post.title}</h3>
                  
                  <p className="text-gray-300 mb-3 line-clamp-2">
                    {post.excerpt || post.content.substring(0, 150) + '...'}
                  </p>
                  
                  <div className="flex flex-wrap gap-2 mb-3">
                    <Badge 
                      variant="outline" 
                      className={categoryColors[post.category] || "text-gray-300 border-gray-600"}
                    >
                      {post.category}
                    </Badge>
                    <Badge 
                      variant="outline" 
                      className={post.published ? "text-green-300 border-green-500/50" : "text-yellow-300 border-yellow-500/50"}
                    >
                      {post.published ? 'Published' : 'Draft'}
                    </Badge>
                    {post.tags && post.tags.slice(0, 2).map((tag) => (
                      <Badge key={tag} variant="outline" className="text-gray-400 border-gray-600">
                        #{tag}
                      </Badge>
                    ))}
                  </div>

                  <div className="flex flex-wrap gap-2 text-sm text-gray-400">
                    <span>Created: {format(new Date(post.created_date), 'MMM d, yyyy')}</span>
                    {post.publish_date && (
                      <span>• Publish: {format(new Date(post.publish_date), 'MMM d, yyyy')}</span>
                    )}
                    <span>• By {post.created_by}</span>
                  </div>
                </div>
              </div>

              {/* Actions */}
              <div className="flex gap-2 ml-4">
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => onTogglePublish(post)}
                  className={`border-gray-600 hover:border-gray-500 ${
                    post.published ? 'text-yellow-400' : 'text-green-400'
                  }`}
                >
                  {post.published ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </Button>
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => onEdit(post)}
                  className="border-gray-600 hover:border-gray-500"
                >
                  <Edit className="w-4 h-4" />
                </Button>
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => onDelete(post.id)}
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