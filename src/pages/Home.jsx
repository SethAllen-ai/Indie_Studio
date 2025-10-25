
import React, { useState, useEffect } from "react";
import { Game, NewsPost } from "@/api/entities";
import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { Play, Calendar, ArrowRight, Download } from "lucide-react"; // Removed Steam icon
import { motion } from "framer-motion";

import HeroSection from "../components/home/HeroSection";
import FeaturedGame from "../components/home/FeaturedGame";
import LatestNews from "../components/home/LatestNews";

export default function Home() {
  const [games, setGames] = useState([]);
  const [news, setNews] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const [gamesData, newsDataRaw] = await Promise.all([
        Game.list('-created_date', 5),
        NewsPost.list()
      ]);
      // Filter and sort news posts
      const newsData = newsDataRaw
        .filter(post => post.published)
        .sort((a, b) => new Date(b.publish_date) - new Date(a.publish_date))
        .slice(0, 3);

      setGames(gamesData);
      setNews(newsData);
    } catch (error) {
      console.error("Error loading data:", error);
    }
    setLoading(false);
  };

  const featuredGame = games.find(game => game.featured) || games[0];

  return (
    <div className="min-h-screen">
      <HeroSection />
      
      {/* Featured Game Section */}
      {featuredGame && !loading && (
        <section className="py-20 px-6">
          <div className="max-w-7xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="text-center mb-12"
            >
              <h2 className="text-4xl font-bold text-white mb-4">Featured Game</h2>
              <p className="text-xl text-gray-300">Our latest creation ready for you to explore</p>
            </motion.div>
            
            <FeaturedGame game={featuredGame} />
          </div>
        </section>
      )}

      {/* Games Gallery */}
      {games.length > 1 && (
        <section className="py-20 px-6 bg-gray-800/30">
          <div className="max-w-7xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="text-center mb-12"
            >
              <h2 className="text-4xl font-bold text-white mb-4">Our Games</h2>
              <p className="text-xl text-gray-300">Discover our collection of indie games</p>
            </motion.div>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {games.slice(0, 6).map((game, index) => (
                <motion.div
                  key={game.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="group bg-gray-800/50 backdrop-blur-sm rounded-xl overflow-hidden hover:transform hover:scale-105 transition-all duration-300"
                >
                  <div className="aspect-video bg-gradient-to-br from-purple-600/20 to-blue-600/20 relative overflow-hidden">
                    {game.hero_image_url ? (
                      <img 
                        src={game.hero_image_url} 
                        alt={game.title}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center">
                        <Play className="w-16 h-16 text-purple-400" />
                      </div>
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                    <div className="absolute bottom-4 left-4 right-4">
                      <h3 className="text-xl font-bold text-white mb-2">{game.title}</h3>
                      <p className="text-gray-300 text-sm line-clamp-2">{game.description}</p>
                    </div>
                  </div>
                  <div className="p-6">
                    <div className="flex items-center justify-between">
                      <span className="px-3 py-1 bg-purple-600/20 text-purple-300 rounded-full text-sm">
                        {game.status?.replace('_', ' ')}
                      </span>
                      <div className="flex items-center gap-2 text-gray-400">
                        <Calendar className="w-4 h-4" />
                        <span className="text-sm">
                          {game.release_date ? new Date(game.release_date).getFullYear() : 'TBA'}
                        </span>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Latest News */}
      {news.length > 0 && (
        <section className="py-20 px-6">
          <div className="max-w-7xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="flex justify-between items-center mb-12"
            >
              <div>
                <h2 className="text-4xl font-bold text-white mb-4">Latest News</h2>
                <p className="text-xl text-gray-300">Stay updated with our development journey</p>
              </div>
              <Link
                to={createPageUrl("News")}
                className="flex items-center gap-2 text-purple-400 hover:text-purple-300 transition-colors duration-200"
              >
                View All
                <ArrowRight className="w-4 h-4" />
              </Link>
            </motion.div>
            
            <LatestNews news={news} />
          </div>
        </section>
      )}

      {/* CTA Section */}
      <section className="py-20 px-6 bg-gradient-to-r from-purple-900/50 to-blue-900/50">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl font-bold text-white mb-6">
              Ready to Join Our Gaming Community?
            </h2>
            <p className="text-xl text-gray-300 mb-8">
              Be the first to play our latest games and connect with fellow indie game enthusiasts
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="px-8 py-4 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-lg hover:from-purple-700 hover:to-blue-700 transition-all duration-200 flex items-center justify-center gap-2">
                <Download className="w-5 h-5" />
                Coming Soon
              </button>
              <Link
                to={createPageUrl("News")}
                className="px-8 py-4 border border-purple-500/50 text-purple-300 rounded-lg hover:bg-purple-500/10 transition-all duration-200 flex items-center justify-center gap-2"
              >
                <Calendar className="w-5 h-5" />
                Follow Updates
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
