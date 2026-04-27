"use client";

import { useEffect, useState } from "react";
import axios from "axios";
import MoodForm from "../../components/MoodForm";
import MoodList from "../../components/MoodList";
import { useRouter } from "next/navigation";

type Mood = {
  mood: string;
  note: string;
};

export default function Dashboard() {
  const [mood, setMood] = useState("");
  const [note, setNote] = useState("");
  const [moods, setMoods] = useState<Mood[]>([]);
  const router = useRouter();

  const username =
    typeof window !== "undefined"
      ? localStorage.getItem("username")
      : null;

  useEffect(() => {
    const role = localStorage.getItem("role");
    if (!role) router.push("/login");
    fetchMoods();
  }, []);

  const fetchMoods = async () => {
    const res = await axios.get(`https://moodsnapbackend.onrender.com/mood/all/${username}`);
    setMoods(res.data);
  };

  const addMood = async () => {
    await axios.post("https://moodsnapbackend.onrender.com/mood/add", { username, mood, note });
    fetchMoods();
  };

  return (
    <div className=" min-h-screen w-full bg-[#0d0b18] px-6 py-10 overflow-hidden">

      {/* Ambient orbs */}
      <div className="absolute -top-24 -right-16 w-[400px] h-[400px] rounded-full bg-purple-700/20 blur-[100px] pointer-events-none" />
      <div className="absolute -bottom-20 -left-10 w-[320px] h-[320px] rounded-full bg-pink-700/20 blur-[100px] pointer-events-none" />

      <div className="relative z-10 max-w-2xl mx-auto">

        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <h1 className="font-serif text-[28px] font-normal text-white">
            Your <em className="italic text-purple-400">Dashboard</em>
          </h1>
          <button
            onClick={() => { localStorage.clear(); router.push("/login"); }}
            className="bg-red-400/10 border border-red-400/25 text-red-400 rounded-full px-5 py-2 text-[13px] hover:bg-red-400/20 transition-all"
          >
            Logout
          </button>
        </div>

        {/* Mood Form */}
        <div className="bg-white/5 border border-white/10 rounded-[16px] p-6 backdrop-blur-md mb-4">
          <MoodForm setMood={setMood} setNote={setNote} addMood={addMood} />
        </div>

        {/* Mood List */}
        <div className="bg-white/5 border border-white/10 rounded-[16px] p-6 backdrop-blur-md">
          <MoodList moods={moods} />
        </div>

      </div>
    </div>
  );
}