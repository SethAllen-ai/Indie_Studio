import React, { useState, useEffect } from "react";
import { Calendar, Search, Filter } from "lucide-react";
import { NewsPost } from "@/api/entities";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { motion } from "framer-motion";
import { format } from "date-fns";

export default function News() {
  const [news, setNews] = useState([]);
  const [filteredNews, setFilteredNews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("all");

  useEffect(() => {
    loadNews();
  }, []);

  useEffect(() => {
    filterNews();
  }, [news, searchTerm, categoryFilter]);

  const loadNews = async () => {
    try {
      const posts = await NewsPost.list(); // ✅ call the async function
      const filtered = posts
        .filter(post => post.published)
        .sort((a, b) => new Date(b.publish_date) - new Date(a.publish_date));

      setNews(filtered);
    } catch (error) {
      console.error("Error loading news:", error);
    } finally {
      setLoading(false);
    }
  };


  const filterNews = () => {
    let filtered = news;

    if (searchTerm) {
      filtered = filtered.filter(post =>
        post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        post.content.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    if (categoryFilter !== "all") {
      filtered = filtered.filter(post => post.category === categoryFilter);
    }

    setFilteredNews(filtered);
  };

  const categoryColors = {
    development: "bg-blue-600/20 text-blue-300 border-blue-500/50",
    release: "bg-green-600/20 text-green-300 border-green-500/50",
    update: "bg-purple-600/20 text-purple-300 border-purple-500/50",
    community: "bg-pink-600/20 text-pink-300 border-pink-500/50",
    announcement: "bg-orange-600/20 text-orange-300 border-orange-500/50"
  };

  return (
    <div className="min-h-screen py-20 px-6">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h1 className="text-5xl font-bold text-white mb-6">Latest News</h1>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Stay updated with our development progress, releases, and community highlights
          </p>
        </motion.div>

        {/* Filters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex flex-col md:flex-row gap-4 mb-12"
        >
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
            <Input
              placeholder="Search news..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 bg-gray-800/50 border-gray-700 text-white placeholder-gray-400"
            />
          </div>
          <Select value={categoryFilter} onValueChange={setCategoryFilter}>
            <SelectTrigger className="w-full md:w-48 bg-gray-800/50 border-gray-700 text-white">
              <Filter className="w-4 h-4 mr-2" />
              <SelectValue placeholder="Category" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Categories</SelectItem>
              <SelectItem value="development">Development</SelectItem>
              <SelectItem value="release">Release</SelectItem>
              <SelectItem value="update">Update</SelectItem>
              <SelectItem value="community">Community</SelectItem>
              <SelectItem value="announcement">Announcement</SelectItem>
            </SelectContent>
          </Select>
        </motion.div>

        {/* Loading State */}
        {loading && (
          <div className="flex justify-center py-20">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-500"></div>
          </div>
        )}

        {/* News Grid */}
        {!loading && (
          <div className="space-y-8">
            {filteredNews.length === 0 ? (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-center py-20"
              >
                <p className="text-xl text-gray-400">No news found matching your criteria.</p>
              </motion.div>
            ) : (
              filteredNews.map((post, index) => (
                <motion.article
                  key={post.id}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="bg-gray-800/30 backdrop-blur-sm rounded-xl border border-gray-700/50 overflow-hidden hover:border-purple-500/30 transition-all duration-300"
                >
                  <div className="grid md:grid-cols-3 gap-6 p-6">
                    {/* Featured Image */}
                    <div className="aspect-video md:aspect-square bg-gradient-to-br from-purple-600/20 to-blue-600/20 rounded-lg overflow-hidden">
                      {post.featured_image_url ? (
                        <img
                          src={post.featured_image_url}
                          alt={post.title}
                          className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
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
                    </div>

                    {/* Content */}
                    <div className="md:col-span-2 space-y-4">
                      <div className="flex items-center gap-4 text-sm text-gray-400">
                        <div className="flex items-center gap-2">
                          <Calendar className="w-4 h-4" />
                          {format(new Date(post.publish_date || post.created_date), 'MMM d, yyyy')}
                        </div>
                        <Badge variant="outline" className={categoryColors[post.category] || "text-gray-300 border-gray-600"}>
                          {post.category}
                        </Badge>
                      </div>

                      <h2 className="text-2xl font-bold text-white hover:text-purple-300 transition-colors duration-200">
                        {post.title}
                      </h2>

                      <p className="text-gray-300 leading-relaxed">
                        {post.excerpt || post.content.substring(0, 200) + '...'}
                      </p>

                      {/* Tags */}
                      {post.tags && post.tags.length > 0 && (
                        <div className="flex flex-wrap gap-2">
                          {post.tags.map((tag) => (
                            <span
                              key={tag}
                              className="px-2 py-1 bg-gray-700/50 text-gray-400 text-xs rounded-full"
                            >
                              #{tag}
                            </span>
                          ))}
                        </div>
                      )}

                      <div className="flex justify-between items-center pt-2">
                        <span className="text-sm text-gray-500">
                          By {post.created_by}
                        </span>
                        <button className="text-purple-400 hover:text-purple-300 transition-colors duration-200">
                          Read Full Article →
                        </button>
                      </div>
                    </div>
                  </div>
                </motion.article>
              ))
            )}
          </div>
        )}
      </div>
    </div>
  );
}