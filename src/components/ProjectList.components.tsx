"use client"

import React, { useState } from "react";
import { Grid, List, Plus } from "lucide-react";

const projects = [
  {
    name: "sooraj_lal",
    url: "soorajlal.vercel.app",
    commit: "profile image",
    date: "Aug 12",
    branch: "development",
    repo: "SOORAJ-006/portfolio",
  },
  {
    name: "task-man-server",
    url: "task-man-server-chi.vercel.app",
    commit: "first commit",
    date: "8/7/24",
    branch: "main",
    repo: "SOORAJ-006/TaskM...",
  },
  {
    name: "medical",
    url: "medical-lime-sigma.vercel.app",
    commit: "v7",
    date: "3/23/24",
    branch: "main",
    repo: "SOORAJ-006/medical",
  },
  {
    name: "javascript",
    url: "javascript-delta-teal.vercel.app",
    commit: "final product",
    date: "5/10/24",
    branch: "main",
    repo: "SOORAJ-006/javascript",
  },
];

const ProjectsDashboard = () => {
  const [view, setView] = useState<"grid" | "list">("grid");
  const [search, setSearch] = useState("");

  const filteredProjects = projects.filter((p) =>
    p.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="p-6 space-y-6">
      {/* Top Controls */}
      <div className="flex items-center justify-between">
        {/* Search Bar */}
        <input
          type="text"
          placeholder="Search Projects..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full max-w-md px-4 py-2 rounded-lg bg-neutral-900 border border-neutral-700 text-gray-300 focus:outline-none focus:border-gray-500"
        />

        {/* Toggle + Add Button */}
        <div className="flex items-center space-x-3 ml-4">
          <button
            onClick={() => setView("grid")}
            className={`p-2 rounded-md border ${
              view === "grid"
                ? "bg-neutral-800 border-neutral-600"
                : "border-transparent hover:bg-neutral-800"
            }`}
          >
            <Grid size={18} />
          </button>
          <button
            onClick={() => setView("list")}
            className={`p-2 rounded-md border ${
              view === "list"
                ? "bg-neutral-800 border-neutral-600"
                : "border-transparent hover:bg-neutral-800"
            }`}
          >
            <List size={18} />
          </button>
          <button className="px-4 py-2 bg-neutral-800 hover:bg-neutral-700 text-gray-200 rounded-md flex items-center space-x-2 border border-neutral-700">
            <Plus size={16} />
            <span>Add New</span>
          </button>
        </div>
      </div>

      {/* Projects Layout */}
      {view === "grid" ? (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredProjects.map((project, idx) => (
            <div
              key={idx}
              className="bg-neutral-900 border border-neutral-800 rounded-lg p-4 hover:bg-neutral-800 transition"
            >
              <h3 className="text-white font-medium">{project.name}</h3>
              <p className="text-sm text-gray-400">{project.url}</p>
              <span className="inline-block mt-2 text-xs bg-neutral-700 text-gray-200 px-2 py-1 rounded-md">
                {project.repo}
              </span>
              <p className="mt-2 text-sm text-gray-400">
                {project.commit} • {project.date} on{" "}
                <span className="text-gray-300">{project.branch}</span>
              </p>
            </div>
          ))}
        </div>
      ) : (
        <div className="space-y-3">
          {filteredProjects.map((project, idx) => (
            <div
              key={idx}
              className="flex items-center justify-between bg-neutral-900 border border-neutral-800 rounded-md px-4 py-3 hover:bg-neutral-800 transition"
            >
              <div>
                <h3 className="text-white font-medium">{project.name}</h3>
                <p className="text-sm text-gray-400">{project.url}</p>
              </div>
              <div className="flex flex-col text-sm text-gray-400 text-right">
                <span>{project.commit}</span>
                <span>
                  {project.date} on{" "}
                  <span className="text-gray-300">{project.branch}</span>
                </span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default ProjectsDashboard;
