"use client";

import { useState } from "react";

export default function Home() {
  const [citiesVenuesDates, setCitiesVenuesDates] = useState("");
  const [bandSizeSetup, setBandSizeSetup] = useState("");
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setResult("");

    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ citiesVenuesDates, bandSizeSetup }),
      });
      const data = await res.json();
      setResult(data.result || data.error);
    } catch {
      setResult("Error generating response.");
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-950 to-gray-900 text-white flex flex-col">
      <div className="flex-1 flex flex-col items-center justify-center px-4 py-12">
        <div className="w-full max-w-xl space-y-8">
          <div className="text-center space-y-2">
            <h1 className="text-4xl font-bold text-[hsl(90,70%,50%)]">Tour Itinerary</h1>
            <p className="text-gray-400">Generate day-by-day tour schedules with AI</p>
          </div>

          <form onSubmit={handleSubmit} className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-6 space-y-4 border border-gray-700">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1">Cities/Venues/Dates (multiline)</label>
              <textarea
                value={citiesVenuesDates}
                onChange={(e) => setCitiesVenuesDates(e.target.value)}
                className="w-full px-4 py-2 bg-gray-900/50 border border-gray-600 rounded-lg text-white focus:outline-none focus:border-[hsl(90,70%,50%)] min-h-[120px]"
                placeholder="New York - Madison Square Garden - March 15&#10;Los Angeles - The Forum - March 18&#10;Chicago - United Center - March 21"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1">Band Size & Setup</label>
              <textarea
                value={bandSizeSetup}
                onChange={(e) => setBandSizeSetup(e.target.value)}
                className="w-full px-4 py-2 bg-gray-900/50 border border-gray-600 rounded-lg text-white focus:outline-none focus:border-[hsl(90,70%,50%)] min-h-[80px]"
                placeholder="5 members, full backline, 2 buses, 1 truck"
                required
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 bg-[hsl(90,70%,50%)] hover:bg-[hsl(90,70%,43%)] disabled:opacity-50 disabled:cursor-not-allowed text-white font-semibold rounded-lg transition-colors"
            >
              {loading ? "Generating..." : "Generate Itinerary"}
            </button>
          </form>

          {result && (
            <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-6 border border-gray-700">
              <h2 className="text-lg font-semibold text-[hsl(90,70%,50%)] mb-3">Tour Itinerary</h2>
              <pre className="whitespace-pre-wrap text-gray-300 text-sm font-mono">{result}</pre>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
