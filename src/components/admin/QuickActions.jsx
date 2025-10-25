import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { Plus, Edit, Users, Settings } from "lucide-react";

export default function QuickActions() {
  const actions = [
    {
      title: "Add New Game",
      description: "Create a new game entry",
      icon: Plus,
      link: createPageUrl("GameManager"),
      color: "from-purple-600 to-blue-600"
    },
    {
      title: "Write News Post",
      description: "Publish a new update",
      icon: Edit,
      link: createPageUrl("NewsManager"),
      color: "from-blue-600 to-cyan-600"
    },
    {
      title: "Manage Players",
      description: "View and manage players",
      icon: Users,
      link: createPageUrl("PlayerManager"),
      color: "from-green-600 to-emerald-600"
    }
  ];

  return (
    <Card className="bg-gray-800/50 border-gray-700">
      <CardHeader>
        <CardTitle className="text-white">Quick Actions</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {actions.map((action, index) => (
          <Link key={action.title} to={action.link} className="block">
            <Button
              variant="ghost"
              className="w-full justify-start h-auto p-4 hover:bg-gray-700 transition-all duration-200 border border-gray-700 hover:border-gray-600"
            >
              <div className="flex items-center gap-4">
                <div className={`p-2 rounded-lg bg-gradient-to-r ${action.color}`}>
                  <action.icon className="w-5 h-5 text-white" />
                </div>
                <div className="text-left">
                  <div className="font-medium text-white">{action.title}</div>
                  <div className="text-sm text-gray-400">{action.description}</div>
                </div>
              </div>
            </Button>
          </Link>
        ))}
      </CardContent>
    </Card>
  );
}