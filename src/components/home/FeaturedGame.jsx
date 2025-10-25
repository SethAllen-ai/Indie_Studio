
import React from "react";
import { motion } from "framer-motion";
import { Play, Calendar, Store, Download, ExternalLink } from "lucide-react";
import { Badge } from "@/components/ui/badge";

export default function FeaturedGame({ game }) {
  if (!game) return null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true }}
      className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-gray-800/50 to-gray-900/50 backdrop-blur-sm border border-gray-700/50"
    >
      <div className="grid lg:grid-cols-2 gap-8 p-8">
        {/* Game Info */}
        <div className="flex flex-col justify-center space-y-6">
          <div>
            <Badge variant="outline" className="mb-4 border-purple-500/50 text-purple-300">
              Featured Game
            </Badge>
            <h3 className="text-4xl font-bold text-white mb-4">{game.title}</h3>
            <p className="text-lg text-gray-300 leading-relaxed mb-6">
              {game.long_description || game.description}
            </p>
          </div>

          <div className="space-y-4">
            <div className="flex flex-wrap gap-4">
              <div className="flex items-center gap-2 text-gray-400">
                <Calendar className="w-4 h-4" />
                <span>{game.release_date ? new Date(game.release_date).toLocaleDateString() : 'Coming Soon'}</span>
              </div>
              {game.genre && (
                <Badge variant="secondary" className="bg-purple-600/20 text-purple-300">
                  {game.genre}
                </Badge>
              )}
              <Badge variant="secondary" className="bg-blue-600/20 text-blue-300">
                {game.status?.replace('_', ' ')}
              </Badge>
            </div>

            {game.platform && game.platform.length > 0 && (
              <div className="flex flex-wrap gap-2">
                {game.platform.map((platform) => (
                  <Badge key={platform} variant="outline" className="text-gray-300 border-gray-600">
                    {platform}
                  </Badge>
                ))}
              </div>
            )}
          </div>

          <div className="flex flex-col sm:flex-row gap-4">
            {game.steam_url ? (
              <a
                href={game.steam_url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 px-6 py-3 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-lg hover:from-blue-700 hover:to-blue-800 transition-all duration-200"
              >
                <Store className="w-5 h-5" />
                View on Steam
              </a>
            ) : (
              <button className="flex items-center justify-center gap-2 px-6 py-3 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-lg hover:from-purple-700 hover:to-blue-700 transition-all duration-200">
                <Download className="w-5 h-5" />
                Coming Soon
              </button>
            )}
            
            {game.trailer_url && (
              <a
                href={game.trailer_url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 px-6 py-3 border border-gray-600 text-gray-300 rounded-lg hover:bg-gray-700 transition-all duration-200"
              >
                <Play className="w-5 h-5" />
                Watch Trailer
              </a>
            )}
          </div>

          {game.price && (
            <div className="text-2xl font-bold text-purple-400">
              ${game.price}
            </div>
          )}
        </div>

        {/* Game Visual */}
        <div className="relative">
          <div className="aspect-video bg-gradient-to-br from-purple-600/20 to-blue-600/20 rounded-lg overflow-hidden">
            {game.hero_image_url ? (
              <img
                src={game.hero_image_url}
                alt={game.title}
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center">
                <Play className="w-20 h-20 text-purple-400" />
              </div>
            )}
          </div>

          {/* Screenshots Gallery */}
          {game.screenshots && game.screenshots.length > 0 && (
            <div className="grid grid-cols-3 gap-2 mt-4">
              {game.screenshots.slice(0, 3).map((screenshot, index) => (
                <div key={index} className="aspect-video bg-gray-800 rounded overflow-hidden">
                  <img
                    src={screenshot}
                    alt={`Screenshot ${index + 1}`}
                    className="w-full h-full object-cover hover:scale-110 transition-transform duration-200 cursor-pointer"
                  />
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
}
