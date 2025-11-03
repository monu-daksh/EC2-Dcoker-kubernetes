"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { BookOpen, Server, Box, Network } from "lucide-react";

const topics = [
  {
    id: "ec2",
    name: "Amazon EC2",
    icon: Server,
    description: "Learn how to deploy, configure, and manage servers on AWS EC2.",
    steps: [
      "Create and connect to an EC2 instance",
      "Install packages and configure security groups",
      "Deploy your first application"
    ],
  },
  {
    id: "docker",
    name: "Docker",
    icon: Box,
    description: "Understand containerization, images, and orchestration basics.",
    steps: [
      "Install Docker & Docker Compose",
      "Build and run containers",
      "Push and pull images"
    ],
  },
  {
    id: "kubernetes",
    name: "Kubernetes",
    icon: Network,
    description: "Learn to orchestrate containers at scale using Kubernetes.",
    steps: [
      "Install kind and kubectl",
      "Create clusters and deploy pods",
      "Scale and expose services"
    ],
  },
];

export default function Home() {
  const [selected, setSelected] = useState(topics[0]);

  return (
    <div className="min-h-screen flex bg-gray-950 text-gray-100">
      {/* Sidebar */}
      <aside className="w-64 border-r border-gray-800 bg-gray-900">
        <div className="p-6 text-2xl font-semibold flex items-center gap-2">
          <BookOpen className="w-6 h-6 text-blue-500" />
          DevOps Learner
        </div>
        <nav className="mt-4 space-y-2">
          {topics.map((topic) => (
            <button
              key={topic.id}
              onClick={() => setSelected(topic)}
              className={`w-full text-left px-5 py-3 flex items-center gap-3 hover:bg-gray-800 transition ${
                selected.id === topic.id ? "bg-gray-800 text-blue-400" : ""
              }`}
            >
              <topic.icon className="w-5 h-5" />
              {topic.name}
            </button>
          ))}
        </nav>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-10">
        <motion.div
          key={selected.id}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
        >
          <h1 className="text-3xl font-bold mb-2 text-blue-400">{selected.name}</h1>
          <p className="text-gray-400 mb-6">{selected.description}</p>

          <div className="space-y-4">
            {selected.steps.map((step, i) => (
              <div
                key={i}
                className="border border-gray-800 bg-gray-900 rounded-xl p-4 hover:border-blue-500 transition"
              >
                <h3 className="text-lg font-medium">
                  Step {i + 1}: <span className="text-blue-300">{step}</span>
                </h3>
              </div>
            ))}
          </div>
        </motion.div>
      </main>
    </div>
  );
}
