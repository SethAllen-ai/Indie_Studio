import React, { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { X, Plus } from "lucide-react";

const platforms = ["PC", "Mac", "Linux", "Steam", "PlayStation", "Xbox", "Nintendo Switch", "Mobile"];
const statuses = ["in_development", "early_access", "released", "coming_soon"];

export default function GameForm({ game, onSubmit, onCancel }) {
  const [formData, setFormData] = useState(game || {
    title: "",
    description: "",
    long_description: "",
    status: "in_development",
    release_date: "",
    genre: "",
    platform: [],
    hero_image_url: "",
    screenshots: [],
    trailer_url: "",
    steam_url: "",
    price: "",
    featured: false
  });

  const [newScreenshot, setNewScreenshot] = useState("");

  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handlePlatformToggle = (platform) => {
    setFormData(prev => ({
      ...prev,
      platform: prev.platform.includes(platform)
        ? prev.platform.filter(p => p !== platform)
        : [...prev.platform, platform]
    }));
  };

  const addScreenshot = () => {
    if (newScreenshot.trim()) {
      setFormData(prev => ({
        ...prev,
        screenshots: [...(prev.screenshots || []), newScreenshot.trim()]
      }));
      setNewScreenshot("");
    }
  };

  const removeScreenshot = (index) => {
    setFormData(prev => ({
      ...prev,
      screenshots: prev.screenshots.filter((_, i) => i !== index)
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const submitData = { ...formData };
    if (submitData.price) {
      submitData.price = parseFloat(submitData.price);
    }
    onSubmit(submitData);
  };

  return (
    <Card className="bg-gray-800/50 border-gray-700">
      <CardHeader>
        <CardTitle className="text-white">
          {game ? 'Edit Game' : 'Add New Game'}
        </CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label htmlFor="title" className="text-gray-300">Title *</Label>
              <Input
                id="title"
                value={formData.title}
                onChange={(e) => handleInputChange('title', e.target.value)}
                className="bg-gray-700 border-gray-600 text-white"
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="genre" className="text-gray-300">Genre</Label>
              <Input
                id="genre"
                value={formData.genre}
                onChange={(e) => handleInputChange('genre', e.target.value)}
                className="bg-gray-700 border-gray-600 text-white"
                placeholder="e.g., Action, RPG, Puzzle"
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="description" className="text-gray-300">Short Description *</Label>
            <Textarea
              id="description"
              value={formData.description}
              onChange={(e) => handleInputChange('description', e.target.value)}
              className="bg-gray-700 border-gray-600 text-white h-24"
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="long_description" className="text-gray-300">Detailed Description</Label>
            <Textarea
              id="long_description"
              value={formData.long_description}
              onChange={(e) => handleInputChange('long_description', e.target.value)}
              className="bg-gray-700 border-gray-600 text-white h-32"
            />
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label htmlFor="status" className="text-gray-300">Status</Label>
              <Select value={formData.status} onValueChange={(value) => handleInputChange('status', value)}>
                <SelectTrigger className="bg-gray-700 border-gray-600 text-white">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {statuses.map((status) => (
                    <SelectItem key={status} value={status}>
                      {status.replace('_', ' ').replace(/\b\w/g, l => l.toUpperCase())}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="release_date" className="text-gray-300">Release Date</Label>
              <Input
                id="release_date"
                type="date"
                value={formData.release_date}
                onChange={(e) => handleInputChange('release_date', e.target.value)}
                className="bg-gray-700 border-gray-600 text-white"
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label className="text-gray-300">Platforms</Label>
            <div className="flex flex-wrap gap-2">
              {platforms.map((platform) => (
                <Badge
                  key={platform}
                  variant={formData.platform.includes(platform) ? "default" : "outline"}
                  className={`cursor-pointer transition-colors ${
                    formData.platform.includes(platform)
                      ? "bg-purple-600 hover:bg-purple-700"
                      : "hover:bg-gray-700"
                  }`}
                  onClick={() => handlePlatformToggle(platform)}
                >
                  {platform}
                </Badge>
              ))}
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label htmlFor="hero_image_url" className="text-gray-300">Hero Image URL</Label>
              <Input
                id="hero_image_url"
                value={formData.hero_image_url}
                onChange={(e) => handleInputChange('hero_image_url', e.target.value)}
                className="bg-gray-700 border-gray-600 text-white"
                placeholder="https://..."
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="trailer_url" className="text-gray-300">Trailer URL</Label>
              <Input
                id="trailer_url"
                value={formData.trailer_url}
                onChange={(e) => handleInputChange('trailer_url', e.target.value)}
                className="bg-gray-700 border-gray-600 text-white"
                placeholder="https://youtube.com/..."
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label className="text-gray-300">Screenshots</Label>
            <div className="flex gap-2">
              <Input
                value={newScreenshot}
                onChange={(e) => setNewScreenshot(e.target.value)}
                className="bg-gray-700 border-gray-600 text-white"
                placeholder="Screenshot URL"
              />
              <Button type="button" onClick={addScreenshot} variant="outline">
                <Plus className="w-4 h-4" />
              </Button>
            </div>
            <div className="flex flex-wrap gap-2 mt-2">
              {formData.screenshots?.map((screenshot, index) => (
                <div key={index} className="flex items-center gap-2 bg-gray-700 px-3 py-1 rounded">
                  <span className="text-sm text-gray-300">Screenshot {index + 1}</span>
                  <Button
                    type="button"
                    size="sm"
                    variant="ghost"
                    onClick={() => removeScreenshot(index)}
                  >
                    <X className="w-3 h-3" />
                  </Button>
                </div>
              ))}
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label htmlFor="steam_url" className="text-gray-300">Steam URL</Label>
              <Input
                id="steam_url"
                value={formData.steam_url}
                onChange={(e) => handleInputChange('steam_url', e.target.value)}
                className="bg-gray-700 border-gray-600 text-white"
                placeholder="https://store.steampowered.com/..."
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="price" className="text-gray-300">Price ($)</Label>
              <Input
                id="price"
                type="number"
                step="0.01"
                value={formData.price}
                onChange={(e) => handleInputChange('price', e.target.value)}
                className="bg-gray-700 border-gray-600 text-white"
              />
            </div>
          </div>

          <div className="flex items-center space-x-2">
            <input
              type="checkbox"
              id="featured"
              checked={formData.featured}
              onChange={(e) => handleInputChange('featured', e.target.checked)}
              className="w-4 h-4 text-purple-600 bg-gray-700 border-gray-600 rounded"
            />
            <Label htmlFor="featured" className="text-gray-300">Featured Game</Label>
          </div>

          <div className="flex justify-end gap-4">
            <Button type="button" variant="outline" onClick={onCancel}>
              Cancel
            </Button>
            <Button type="submit" className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700">
              {game ? 'Update Game' : 'Create Game'}
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}