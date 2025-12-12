"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

export default function Login() {
  const [email, setEmail] = useState("");
  const router = useRouter();

  const handleLogin = (e) => {
    e.preventDefault();
    // Mock login: store email in localStorage and redirect
    localStorage.setItem("user_email", email || "guest@example.com");
    router.push("/dashboard");
  };

  return (
    <div className="container">
      <h1>Task Manager — Login</h1>
      <form onSubmit={handleLogin}>
        <label>Email</label>
        <input value={email} onChange={(e)=>setEmail(e.target.value)} placeholder="you@example.com" />
        <button type="submit">Enter</button>
      </form>
    </div>
  );
}