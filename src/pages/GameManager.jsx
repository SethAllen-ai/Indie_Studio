import React, { useState, useEffect } from "react";
import { Game } from "@/api/entities";
import { Button } from "@/components/ui/button";
import { Plus, Edit, Trash2, Eye } from "lucide-react";
import { motion } from "framer-motion";

import GameList from "../components/admin/GameList";
import GameForm from "../components/admin/GameForm";

export default function GameManager() {
  const [games, setGames] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingGame, setEditingGame] = useState(null);

  useEffect(() => {
    loadGames();
  }, []);

  const loadGames = async () => {
    try {
      const data = await Game.list('-created_date');
      setGames(data);
    } catch (error) {
      console.error("Error loading games:", error);
    }
    setLoading(false);
  };

  const handleSubmit = async (gameData) => {
    try {
      if (editingGame) {
        await Game.update(editingGame.id, gameData);
      } else {
        await Game.create(gameData);
      }
      setShowForm(false);
      setEditingGame(null);
      loadGames();
    } catch (error) {
      console.error("Error saving game:", error);
    }
  };

  const handleEdit = (game) => {
    setEditingGame(game);
    setShowForm(true);
  };

  const handleDelete = async (gameId) => {
    if (confirm("Are you sure you want to delete this game?")) {
      try {
        await Game.delete(gameId);
        loadGames();
      } catch (error) {
        console.error("Error deleting game:", error);
      }
    }
  };

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold text-white">Game Manager</h1>
          <p className="text-gray-400">Manage your game library and showcase</p>
        </div>
        <Button
          onClick={() => {
            setEditingGame(null);
            setShowForm(true);
          }}
          className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700"
        >
          <Plus className="w-4 h-4 mr-2" />
          Add New Game
        </Button>
      </div>

      {showForm ? (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <GameForm
            game={editingGame}
            onSubmit={handleSubmit}
            onCancel={() => {
              setShowForm(false);
              setEditingGame(null);
            }}
          />
        </motion.div>
      ) : (
        <GameList
          games={games}
          loading={loading}
          onEdit={handleEdit}
          onDelete={handleDelete}
        />
      )}
    </div>
  );
}