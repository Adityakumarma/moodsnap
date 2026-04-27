"use client";

import { useEffect, useState } from "react";
import axios from "axios";
import { useRouter } from "next/navigation";

type Mood = {
  _id: string;
  username: string;
  mood: string;
  note: string;
};

export default function AdminPage() {
  const [moods, setMoods] = useState<Mood[]>([]);
  const router = useRouter();

  useEffect(() => {
    const role = localStorage.getItem("role");
    if (role !== "admin") {
      router.push("/dashboard");
    } else {
      fetchMoods();
    }
  }, []);

  const fetchMoods = async () => {
    try {
      const res = await axios.get("https://moodsnapbackend.onrender.com/mood/all-admin");
      setMoods(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const deleteMood = async (id: string) => {
    await axios.delete(`https://moodsnapbackend.onrender.com/mood/delete/${id}`);
    fetchMoods();
  };

  const total = moods.length;

  return (
    <div className=" min-h-screen w-full bg-[#0d0b18] px-4 sm:px-6 py-8 sm:py-10 overflow-hidden">

      {/* Ambient orbs */}
      <div className="absolute -top-24 -right-16 w-[400px] h-[400px] rounded-full bg-purple-700/20 blur-[100px] pointer-events-none" />
      <div className="absolute -bottom-20 -left-10 w-[300px] h-[300px] rounded-full bg-pink-700/20 blur-[100px] pointer-events-none" />

      <div className="relative z-10 max-w-3xl mx-auto">

        {/* Header */}
        <div className="mb-6">
          <h1 className="font-serif text-2xl sm:text-[28px] font-normal text-white mb-1">
            Admin <em className="italic text-purple-400">Dashboard</em>
           
          </h1>
          <p className="text-[13px] text-white/35">Manage all user moods and data</p>
        </div>

        {/* Stat Card */}
        <div className="inline-block bg-white/5 border border-white/10 rounded-[14px] px-5 py-4 mb-6 min-w-full">
          <p className="text-[11px] text-white/35 uppercase tracking-widest mb-1.5">Total Mood Entries</p>
          <h2 className="font-serif text-[32px] font-normal text-white">{total}</h2>
        </div>

        {/* Table — visible on sm+ */}
        <div className="hidden sm:block bg-white/5 border border-white/10 rounded-[16px] overflow-hidden">
          <table className="w-full border-collapse">
            <thead>
              <tr className="border-b border-white/10">
                <th className="px-4 py-3.5 text-left text-[11px] text-white/35 uppercase tracking-widest font-normal">User</th>
                <th className="px-4 py-3.5 text-left text-[11px] text-white/35 uppercase tracking-widest font-normal">Mood</th>
                <th className="px-4 py-3.5 text-left text-[11px] text-white/35 uppercase tracking-widest font-normal">Note</th>
                <th className="px-4 py-3.5 text-center text-[11px] text-white/35 uppercase tracking-widest font-normal">Action</th>
              </tr>
            </thead>
            <tbody>
              {moods.length === 0 ? (
                <tr>
                  <td colSpan={4} className="text-center py-7 text-[13px] text-white/25">
                    No data available
                  </td>
                </tr>
              ) : (
                moods.map((m) => (
                  <tr key={m._id} className="border-b border-white/6 last:border-none hover:bg-white/3 transition-colors">
                    <td className="px-4 py-3 text-sm font-medium text-white">{m.username}</td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2">
                        <div className="w-[7px] h-[7px] rounded-full bg-purple-400/60 shrink-0" />
                        <span className="text-sm text-white">{m.mood}</span>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-sm text-white/40">{m.note}</td>
                    <td className="px-4 py-3 text-center">
                      <button
                        onClick={() => deleteMood(m._id)}
                        className="bg-red-400/10 border border-red-400/25 text-red-400 rounded-full px-4 py-1 text-[12px] hover:bg-red-400/20 transition-all"
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Card stack — visible on mobile only */}
        <div className="flex sm:hidden flex-col gap-3">
          {moods.length === 0 ? (
            <p className="text-center py-7 text-[13px] text-white/25">No data available</p>
          ) : (
            moods.map((m) => (
              <div key={m._id} className="bg-white/5 border border-white/10 rounded-[16px] px-4 py-4">
                <div className="flex justify-between items-start mb-3">
                  <span className="text-sm font-medium text-white">{m.username}</span>
                  <button
                    onClick={() => deleteMood(m._id)}
                    className="bg-red-400/10 border border-red-400/25 text-red-400 rounded-full px-3 py-1 text-[12px] hover:bg-red-400/20 transition-all"
                  >
                    Delete
                  </button>
                </div>
                <div className="flex items-center gap-2 mb-1.5">
                  <div className="w-[7px] h-[7px] rounded-full bg-purple-400/60 shrink-0" />
                  <span className="text-sm text-white">{m.mood}</span>
                </div>
                <p className="text-[13px] text-white/40 leading-relaxed">{m.note}</p>
              </div>
            ))
          )}
        </div>

      </div>
    </div>
  );
}