"use client";
import Image from "next/image";
import { useState } from "react";

export default function Home() {
  const [playlistUrl, setPlaylistUrl] = useState("");
  const [mood, setMood] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);

  const handleGenerate = () => {
    // yeah i need to do this
  };

  return (
    <div className="flex min-h-screen bg-zinc-50 font-sans dark:bg-black">
      <main className="flex min-h-screen w-full max-w-3xl flex-col items-start justify-start py-32 px-16 bg-white dark:bg-black">
        <h1 className="text-5xl font-bold text-gray-900 dark:text-white mb-8">
          Playlist Generator
        </h1>

        <p className="text-gray-600 dark:text-gray-400 mb-2">
          Generate a playlist bc youre to lazy to do it yourself.
        </p>

        <p className="text-blue-600 dark:text-blue-400 hover:underline mb-6">
          {playlistUrl && (
            <a href={playlistUrl} target="_blank" rel="noopener noreferrer">
              {playlistUrl}
            </a>
          )}
        </p>

        <div className="w-full mb-4">
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            Desired Mood
          </label>
          <select
            value={mood}
            onChange={(e) => setMood(e.target.value)}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg 
                       focus:ring-2 focus:ring-green-500 dark:bg-gray-800 
                       dark:border-gray-600 dark:text-white"
          >
            <option value="">Select a mood...</option>
            <option value="energetic">Energetic</option>
            <option value="chill">Chill</option>
            <option value="happy">Happy</option>
            <option value="sad">Sad</option>
            <option value="focused">Focused</option>
          </select>
        </div>

        <div className="w-full mb-4">
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            Base Song (Optional)
          </label>
          <input
            type="text"
            placeholder="Search for a song on Spotify..."
            className="w-full px-4 py-3 border border-gray-300 rounded-lg 
                       focus:ring-2 focus:ring-green-500 dark:bg-gray-800 
                       dark:border-gray-600 dark:text-white 
                       placeholder-gray-500 dark:placeholder-gray-400"
          />
        </div>

        <div className="mb-4">
          <button
            onClick={handleGenerate}
            disabled={isGenerating}
            className="px-6 py-3 bg-blue-600 text-white font-medium rounded-lg 
                       hover:bg-blue-700 disabled:opacity-50 
                       disabled:cursor-not-allowed transition-colors"
          >
            {isGenerating ? "Generating..." : "Generate Playlist"}
          </button>
        </div>
      </main>
    </div>
  );
}
