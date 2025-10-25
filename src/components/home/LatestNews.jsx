import React from "react";
import { motion } from "framer-motion";
import { Calendar, ArrowRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { format } from "date-fns";

export default function LatestNews({ news }) {
  const categoryColors = {
    development: "bg-blue-600/20 text-blue-300 border-blue-500/50",
    release: "bg-green-600/20 text-green-300 border-green-500/50",
    update: "bg-purple-600/20 text-purple-300 border-purple-500/50",
    community: "bg-pink-600/20 text-pink-300 border-pink-500/50",
    announcement: "bg-orange-600/20 text-orange-300 border-orange-500/50"
  };

  return (
    <div className="grid md:grid-cols-3 gap-8">
      {news.map((post, index) => (
        <motion.article
          key={post.id}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: index * 0.1 }}
          viewport={{ once: true }}
          className="group bg-gray-800/30 backdrop-blur-sm rounded-xl overflow-hidden hover:transform hover:scale-105 transition-all duration-300 border border-gray-700/50"
        >
          {/* Featured Image */}
          <div className="aspect-video bg-gradient-to-br from-purple-600/20 to-blue-600/20 relative overflow-hidden">
            {post.featured_image_url ? (
              <img
                src={post.featured_image_url}
                alt={post.title}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center">
                <div className="w-16 h-16 bg-gradient-to-r from-purple-500 to-blue-500 rounded-full flex items-center justify-center">
                  <span className="text-2xl font-bold text-white">
                    {post.title.charAt(0)}
                  </span>
                </div>
              </div>
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
          </div>

          {/* Content */}
          <div className="p-6 space-y-4">
            <div className="flex items-center gap-2 text-sm text-gray-400">
              <Calendar className="w-4 h-4" />
              {format(new Date(post.publish_date || post.created_date), 'MMM d, yyyy')}
            </div>

            <div className="space-y-3">
              <div className="flex items-start justify-between gap-2">
                <h3 className="text-xl font-bold text-white group-hover:text-purple-300 transition-colors duration-200 line-clamp-2">
                  {post.title}
                </h3>
                <Badge variant="outline" className={categoryColors[post.category] || "text-gray-300 border-gray-600"}>
                  {post.category}
                </Badge>
              </div>

              <p className="text-gray-300 line-clamp-3 leading-relaxed">
                {post.excerpt || post.content.substring(0, 150) + '...'}
              </p>
            </div>

            {/* Tags */}
            {post.tags && post.tags.length > 0 && (
              <div className="flex flex-wrap gap-2">
                {post.tags.slice(0, 3).map((tag) => (
                  <span
                    key={tag}
                    className="px-2 py-1 bg-gray-700/50 text-gray-400 text-xs rounded-full"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            )}

            <div className="flex items-center justify-between pt-2">
              <button className="flex items-center gap-2 text-purple-400 hover:text-purple-300 transition-colors duration-200 group">
                Read More
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-200" />
              </button>
            </div>
          </div>
        </motion.article>
      ))}
    </div>
  );
}