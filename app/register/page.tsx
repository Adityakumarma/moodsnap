"use client";

import { useState } from "react";
import axios from "axios";
import { useRouter } from "next/navigation";

export default function Register() {
  const [username, setUsername] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const [error, setError] = useState<string>("");

  const router = useRouter();

  const register = async () => {
    if (!username.trim() || !password.trim()) {
      setError("All fields are required");
      return;
    }

    if (password.length < 4) {
      setError("Password must be at least 4 characters");
      return;
    }

    try {
      setError("");

      await axios.post("https://moodsnapbackend.onrender.com/auth/register", {
        username,
        password,
        role: "user",
      });

      alert("Registered successfully");
      router.push("/login");

    } catch (err) {
      console.error(err);
      setError("Registration failed. Try again.");
    }
  };

  return (
    <div className=" min-h-screen w-full bg-[#0d0b18] flex items-center justify-center px-6 overflow-hidden">

      {/* Ambient orbs */}
      <div className="absolute -top-32 -right-20 w-[420px] h-[420px] rounded-full bg-purple-700/25 blur-[100px] pointer-events-none" />
      <div className="absolute -bottom-20 -left-16 w-[340px] h-[340px] rounded-full bg-pink-700/25 blur-[100px] pointer-events-none" />

      <div className="relative z-10 w-full max-w-sm bg-white/5 border border-white/10 rounded-[20px] p-9 backdrop-blur-md">

        <h2 className="font-serif text-[28px] font-normal text-white text-center mb-7">
          Create account <em className="italic text-purple-400">😊</em>
        </h2>

        {/* Error Message */}
        {error && (
          <p className="text-red-400 text-[13px] text-center mb-4 bg-red-400/8 border border-red-400/20 rounded-[8px] px-3 py-2">
            {error}
          </p>
        )}

        {/* Username */}
        <label className="block text-[11px] text-white/40 uppercase tracking-widest mb-1.5">
          Username
        </label>
        <input
          className="w-full bg-white/7 border border-white/15 rounded-[10px] px-3.5 py-2.5 text-sm text-white placeholder-white/25 focus:outline-none focus:border-purple-400/60 focus:bg-purple-400/7 transition-all mb-4"
          placeholder="Your username"
          value={username}
          onChange={(e) => { setUsername(e.target.value); setError(""); }}
        />

        {/* Password */}
        <label className="block text-[11px] text-white/40 uppercase tracking-widest mb-1.5">
          Password
        </label>
        <input
          type="password"
          className="w-full bg-white/7 border border-white/15 rounded-[10px] px-3.5 py-2.5 text-sm text-white placeholder-white/25 focus:outline-none focus:border-purple-400/60 focus:bg-purple-400/7 transition-all mb-5"
          placeholder="••••••••"
          value={password}
          onChange={(e) => { setPassword(e.target.value); setError(""); }}
        />

        {/* Button */}
        <button
          onClick={register}
          className="w-full py-3 rounded-full bg-white text-[#0d0b18] text-sm font-medium hover:opacity-90 hover:scale-[1.02] transition-all duration-150"
        >
          Register
        </button>

        {/* Login Link */}
        <p className="text-[13px] text-white/35 text-center mt-5">
          Already have an account?{" "}
          <a href="/login" className="text-purple-400 hover:underline">
            Login
          </a>
        </p>

      </div>
    </div>
  );
}