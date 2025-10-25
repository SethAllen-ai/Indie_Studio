import React, { useState, useEffect } from "react";
import { Player } from "@/api/entities";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Users, Search, Filter, UserPlus, Trophy, Clock } from "lucide-react";
import { format } from "date-fns";

export default function PlayerManager() {
  const [players, setPlayers] = useState([]);
  const [filteredPlayers, setFilteredPlayers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");

  useEffect(() => {
    loadPlayers();
  }, []);

  useEffect(() => {
    filterPlayers();
  }, [players, searchTerm, statusFilter]);

  const loadPlayers = async () => {
    try {
      const data = await Player.list('-created_date');
      setPlayers(data);
    } catch (error) {
      console.error("Error loading players:", error);
    }
    setLoading(false);
  };

  const filterPlayers = () => {
    let filtered = players;

    if (searchTerm) {
      filtered = filtered.filter(player =>
        player.username.toLowerCase().includes(searchTerm.toLowerCase()) ||
        player.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
        (player.display_name && player.display_name.toLowerCase().includes(searchTerm.toLowerCase()))
      );
    }

    if (statusFilter !== "all") {
      filtered = filtered.filter(player => player.status === statusFilter);
    }

    setFilteredPlayers(filtered);
  };

  const updatePlayerStatus = async (playerId, newStatus) => {
    try {
      const player = players.find(p => p.id === playerId);
      await Player.update(playerId, { ...player, status: newStatus });
      loadPlayers();
    } catch (error) {
      console.error("Error updating player status:", error);
    }
  };

  const statusColors = {
    active: "bg-green-600/20 text-green-300 border-green-500/50",
    inactive: "bg-gray-600/20 text-gray-300 border-gray-500/50",
    banned: "bg-red-600/20 text-red-300 border-red-500/50"
  };

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold text-white">Player Manager</h1>
          <p className="text-gray-400">Manage your gaming community</p>
        </div>
        <div className="flex items-center gap-4">
          <div className="text-right">
            <div className="text-2xl font-bold text-white">{players.length}</div>
            <div className="text-sm text-gray-400">Total Players</div>
          </div>
          <Users className="w-8 h-8 text-purple-400" />
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-col md:flex-row gap-4 mb-8">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
          <Input
            placeholder="Search players..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10 bg-gray-800/50 border-gray-700 text-white placeholder-gray-400"
          />
        </div>
        <Select value={statusFilter} onValueChange={setStatusFilter}>
          <SelectTrigger className="w-full md:w-48 bg-gray-800/50 border-gray-700 text-white">
            <Filter className="w-4 h-4 mr-2" />
            <SelectValue placeholder="Status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Status</SelectItem>
            <SelectItem value="active">Active</SelectItem>
            <SelectItem value="inactive">Inactive</SelectItem>
            <SelectItem value="banned">Banned</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <Card className="bg-gray-800/50 border-gray-700">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-gray-400">Active Players</CardTitle>
            <UserPlus className="w-4 h-4 text-green-400" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-white">
              {players.filter(p => p.status === 'active').length}
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gray-800/50 border-gray-700">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-gray-400">Avg Level</CardTitle>
            <Trophy className="w-4 h-4 text-yellow-400" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-white">
              {players.length > 0 ? Math.round(players.reduce((sum, p) => sum + (p.level || 1), 0) / players.length) : 0}
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gray-800/50 border-gray-700">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-gray-400">New This Week</CardTitle>
            <Clock className="w-4 h-4 text-blue-400" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-white">
              {players.filter(p => {
                const weekAgo = new Date();
                weekAgo.setDate(weekAgo.getDate() - 7);
                return new Date(p.created_date) > weekAgo;
              }).length}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Players List */}
      {loading ? (
        <div className="flex justify-center py-20">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-500"></div>
        </div>
      ) : filteredPlayers.length === 0 ? (
        <Card className="bg-gray-800/50 border-gray-700">
          <CardContent className="text-center py-20">
            <p className="text-gray-400 text-lg">No players found matching your criteria.</p>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-4">
          {filteredPlayers.map((player) => (
            <Card key={player.id} className="bg-gray-800/50 border-gray-700 hover:border-gray-600 transition-all duration-200">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    {/* Avatar */}
                    <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-blue-500 rounded-full flex items-center justify-center flex-shrink-0">
                      {player.avatar_url ? (
                        <img
                          src={player.avatar_url}
                          alt={player.username}
                          className="w-full h-full rounded-full object-cover"
                        />
                      ) : (
                        <span className="text-lg font-bold text-white">
                          {player.username.charAt(0).toUpperCase()}
                        </span>
                      )}
                    </div>

                    {/* Player Info */}
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <h3 className="text-lg font-bold text-white">{player.display_name || player.username}</h3>
                        <Badge variant="outline" className={statusColors[player.status]}>
                          {player.status}
                        </Badge>
                      </div>
                      <div className="text-sm text-gray-400">
                        @{player.username} • {player.email}
                      </div>
                      <div className="flex items-center gap-4 mt-2 text-sm text-gray-500">
                        <span>Level {player.level || 1}</span>
                        <span>•</span>
                        <span>{player.experience_points || 0} XP</span>
                        <span>•</span>
                        <span>Joined {format(new Date(player.created_date), 'MMM d, yyyy')}</span>
                        {player.last_login && (
                          <>
                            <span>•</span>
                            <span>Last seen {format(new Date(player.last_login), 'MMM d, yyyy')}</span>
                          </>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex gap-2">
                    <Select
                      value={player.status}
                      onValueChange={(value) => updatePlayerStatus(player.id, value)}
                    >
                      <SelectTrigger className="w-32 bg-gray-700 border-gray-600 text-white">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="active">Active</SelectItem>
                        <SelectItem value="inactive">Inactive</SelectItem>
                        <SelectItem value="banned">Banned</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                {/* Achievements */}
                {player.achievements && player.achievements.length > 0 && (
                  <div className="mt-4 pt-4 border-t border-gray-700">
                    <div className="text-sm text-gray-400 mb-2">Achievements:</div>
                    <div className="flex flex-wrap gap-2">
                      {player.achievements.slice(0, 5).map((achievement) => (
                        <Badge key={achievement} variant="outline" className="text-yellow-300 border-yellow-500/50">
                          🏆 {achievement}
                        </Badge>
                      ))}
                      {player.achievements.length > 5 && (
                        <Badge variant="outline" className="text-gray-400 border-gray-600">
                          +{player.achievements.length - 5} more
                        </Badge>
                      )}
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}