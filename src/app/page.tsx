"use client"

import Link from "next/link";
import { Github } from "lucide-react"; // optional: lucide-react icons
import { useEffect } from "react";
import axios from 'axios'

export default function Home() {

  const handleLogin = async () => {

    window.location.href = "http://localhost:5001/api/v1/auth/github";
  }

  return (
    <main className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-900 via-gray-800 to-black text-white">
      <div className="text-center max-w-xl p-8">
        {/* App Name */}
        <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 to-cyan-400">
          HOSTER_CID
        </h1>

        {/* Description */}
        <p className="mt-6 text-lg text-gray-300 leading-relaxed">
          Deploy your apps effortlessly with <span className="font-semibold text-white">HOSTER_CID</span>.  
          A simple, fast, and reliable way to host your projects directly from GitHub.
        </p>

        {/* Actions */}
        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">

            <button 
              className="inline-flex items-center gap-2 rounded-xl px-6 py-3 bg-gray-900 text-white border border-gray-700 hover:bg-gray-800 transition-all"
              onClick={handleLogin}
            >
            
            <Github className="w-5 h-5" />
            Login with GitHub
            </button>

          <Link
            href="/api/v1/auth/github"
            className="inline-flex items-center gap-2 rounded-xl px-6 py-3 bg-indigo-600 text-white hover:bg-indigo-500 shadow-lg shadow-indigo-500/30 transition-all"
          >
            <Github className="w-5 h-5" />
            Sign Up with GitHub
          </Link>
        </div>

        {/* Footer Note */}
        <p className="mt-10 text-sm text-gray-500">
          Only GitHub accounts are supported for authentication.
        </p>
      </div>
    </main>
  );
}
