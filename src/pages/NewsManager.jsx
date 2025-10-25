import React, { useState, useEffect } from "react";
import { NewsPost } from "@/api/entities";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";
import { motion } from "framer-motion";

import NewsList from "../components/admin/NewsList";
import NewsForm from "../components/admin/NewsForm";

export default function NewsManager() {
  const [news, setNews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingPost, setEditingPost] = useState(null);

  useEffect(() => {
    loadNews();
  }, []);

  const loadNews = async () => {
    try {
      const data = await NewsPost.list('-created_date');
      setNews(data);
    } catch (error) {
      console.error("Error loading news:", error);
    }
    setLoading(false);
  };

  const handleSubmit = async (postData) => {
    try {
      if (editingPost) {
        await NewsPost.update(editingPost.id, postData);
      } else {
        await NewsPost.create(postData);
      }
      setShowForm(false);
      setEditingPost(null);
      loadNews();
    } catch (error) {
      console.error("Error saving news post:", error);
    }
  };

  const handleEdit = (post) => {
    setEditingPost(post);
    setShowForm(true);
  };

  const handleDelete = async (postId) => {
    if (confirm("Are you sure you want to delete this news post?")) {
      try {
        await NewsPost.delete(postId);
        loadNews();
      } catch (error) {
        console.error("Error deleting news post:", error);
      }
    }
  };

  const togglePublish = async (post) => {
    try {
      await NewsPost.update(post.id, { 
        ...post, 
        published: !post.published,
        publish_date: !post.published ? new Date().toISOString().split('T')[0] : post.publish_date
      });
      loadNews();
    } catch (error) {
      console.error("Error updating news post:", error);
    }
  };

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold text-white">News Manager</h1>
          <p className="text-gray-400">Create and manage your development updates</p>
        </div>
        <Button
          onClick={() => {
            setEditingPost(null);
            setShowForm(true);
          }}
          className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700"
        >
          <Plus className="w-4 h-4 mr-2" />
          Write New Post
        </Button>
      </div>

      {showForm ? (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <NewsForm
            post={editingPost}
            onSubmit={handleSubmit}
            onCancel={() => {
              setShowForm(false);
              setEditingPost(null);
            }}
          />
        </motion.div>
      ) : (
        <NewsList
          news={news}
          loading={loading}
          onEdit={handleEdit}
          onDelete={handleDelete}
          onTogglePublish={togglePublish}
        />
      )}
    </div>
  );
}