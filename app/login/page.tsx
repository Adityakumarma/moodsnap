"use client";

import { useState } from "react";
import axios from "axios";
import { useRouter } from "next/navigation";

export default function Login() {
  const [username, setUsername] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const router = useRouter();

  const handleLogin = async () => {
    if (!username || !password) {
      alert("Please enter username and password");
      return;
    }

    try {
      const res = await axios.post("https://moodsnapbackend.onrender.com/auth/login", {
        username,
        password,
      });

      if (res.data.role) {
        localStorage.setItem("username", username);
        localStorage.setItem("role", res.data.role);

        if (res.data.role === "admin") {
          router.push("/admin");
        } else {
          router.push("/dashboard");
        }
      } else {
        alert("Invalid credentials");
      }
    } catch (error) {
      console.error("Login error:", error);
      alert("Something went wrong");
    }
  };

  return (
    <div className=" min-h-screen w-full bg-[#0d0b18] flex items-center justify-center px-6 overflow-hidden">

      {/* Ambient orbs */}
      <div className="absolute -top-32 -left-20 w-[420px] h-[420px] rounded-full bg-purple-700/25 blur-[100px] pointer-events-none" />
      <div className="absolute -bottom-20 -right-16 w-[340px] h-[340px] rounded-full bg-pink-700/25 blur-[100px] pointer-events-none" />

      <div className="relative z-10 w-full max-w-sm bg-white/5 border border-white/10 rounded-[20px] p-9 backdrop-blur-md">

        <h2 className="font-serif text-[28px] font-normal text-white text-center mb-7">
          Welcome back <em className="italic text-purple-400">😊</em>
        </h2>

        {/* Username */}
        <label className="block text-[11px] text-white/40 uppercase tracking-widest mb-1.5">
          Username
        </label>
        <input
          className="w-full bg-white/7 border border-white/15 rounded-[10px] px-3.5 py-2.5 text-sm text-white placeholder-white/25 focus:outline-none focus:border-purple-400/60 focus:bg-purple-400/7 transition-all mb-4"
          placeholder="Your username"
          onChange={(e) => setUsername(e.target.value)}
        />

        {/* Password */}
        <label className="block text-[11px] text-white/40 uppercase tracking-widest mb-1.5">
          Password
        </label>
        <input
          type="password"
          className="w-full bg-white/7 border border-white/15 rounded-[10px] px-3.5 py-2.5 text-sm text-white placeholder-white/25 focus:outline-none focus:border-purple-400/60 focus:bg-purple-400/7 transition-all mb-5"
          placeholder="••••••••"
          onChange={(e) => setPassword(e.target.value)}
        />

        {/* Login Button */}
        <button
          onClick={handleLogin}
          className="w-full py-3 rounded-full bg-white text-[#0d0b18] text-sm font-medium hover:opacity-90 hover:scale-[1.02] transition-all duration-150"
        >
          Login
        </button>

        {/* Register Link */}
        <p className="text-[13px] text-white/35 text-center mt-5">
          Don't have an account?{" "}
          <a href="/register" className="text-purple-400 hover:underline">
            Register
          </a>
        </p>

      </div>
    </div>
  );
}