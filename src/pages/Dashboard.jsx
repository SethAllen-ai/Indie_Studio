import React, { useState, useEffect } from "react";
import { Game, NewsPost, Player } from "@/api/entities";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Gamepad2, Newspaper, Users, TrendingUp, Eye, MessageSquare, Download } from "lucide-react";
import { motion } from "framer-motion";

import StatsOverview from "../components/admin/StatsOverview";
import RecentActivity from "../components/admin/RecentActivity";
import QuickActions from "../components/admin/QuickActions";

export default function Dashboard() {
  const [stats, setStats] = useState({
    games: 0,
    news: 0,
    players: 0,
    publishedNews: 0
  });
  const [loading, setLoading] = useState(true);
  const [recentGames, setRecentGames] = useState([]);
  const [recentNews, setRecentNews] = useState([]);

  useEffect(() => {
    loadDashboardData();
  }, []);

  const loadDashboardData = async () => {
    try {
      const [games, news, players] = await Promise.all([
        Game.list('-created_date'),
        NewsPost.list('-created_date'),
        Player.list('-created_date')
      ]);

      setStats({
        games: games.length,
        news: news.length,
        players: players.length,
        publishedNews: news.filter(post => post.published).length
      });

      setRecentGames(games.slice(0, 5));
      setRecentNews(news.slice(0, 5));
    } catch (error) {
      console.error("Error loading dashboard data:", error);
    }
    setLoading(false);
  };

  const statCards = [
    {
      title: "Total Games",
      value: stats.games,
      icon: Gamepad2,
      color: "from-purple-500 to-blue-500",
      change: "+2 this month"
    },
    {
      title: "News Posts",
      value: stats.news,
      icon: Newspaper,
      color: "from-blue-500 to-cyan-500",
      change: `${stats.publishedNews} published`
    },
    {
      title: "Registered Players",
      value: stats.players,
      icon: Users,
      color: "from-green-500 to-emerald-500",
      change: "+12% this week"
    },
    {
      title: "Total Views",
      value: "24.5K",
      icon: Eye,
      color: "from-orange-500 to-red-500",
      change: "+8% this month"
    }
  ];

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-white">Dashboard Overview</h1>
          <p className="text-gray-400">Welcome back! Here's what's happening with your games.</p>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {statCards.map((stat, index) => (
          <motion.div
            key={stat.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
          >
            <Card className="bg-gray-800/50 border-gray-700 hover:border-gray-600 transition-all duration-200">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-gray-400">
                  {stat.title}
                </CardTitle>
                <div className={`p-2 rounded-lg bg-gradient-to-r ${stat.color}`}>
                  <stat.icon className="w-4 h-4 text-white" />
                </div>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-white mb-1">
                  {loading ? "..." : stat.value}
                </div>
                <p className="text-xs text-gray-500 flex items-center gap-1">
                  <TrendingUp className="w-3 h-3" />
                  {stat.change}
                </p>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Main Content */}
      <div className="grid lg:grid-cols-3 gap-6">
        {/* Stats Overview */}
        <div className="lg:col-span-2">
          <StatsOverview />
        </div>

        {/* Quick Actions */}
        <div>
          <QuickActions />
        </div>
      </div>

      {/* Recent Activity */}
      <RecentActivity 
        recentGames={recentGames}
        recentNews={recentNews}
        loading={loading}
      />
    </div>
  );
}