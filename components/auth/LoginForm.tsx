"use client"

import { useState } from "react"
import Link from "next/link"
import { Lock, User } from "lucide-react"

interface LoginFormProps {
  onSubmit?: (data: { username: string; password: string }) => void
}

export default function LoginForm({ onSubmit }: LoginFormProps) {
  const [username, setUsername] = useState("")
  const [password, setPassword] = useState("")

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    onSubmit?.({ username, password })
  }

  return (
    <div
      className="w-full max-w-sm rounded-2xl border border-white/10 p-8"
      style={{ background: "radial-gradient(circle at 50% 40%, #101828 0%, #030712 70%)" }}
    >
      <h2 className="form-title mb-8">Log in to Your Account</h2>

      <form onSubmit={handleSubmit}>
        <div className="relative mb-4">
          <User className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-body" />
          <input
            type="text"
            placeholder="Username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            className="w-full bg-dark/60 border border-white/10 rounded-lg pl-10 pr-4 py-2.5 text-heading placeholder:text-body/60 focus:outline-none focus:border-white/30 transition-colors"
          />
        </div>

        <div className="relative mb-6">
          <Lock className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-body" />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full bg-dark/60 border border-white/10 rounded-lg pl-10 pr-4 py-2.5 text-heading placeholder:text-body/60 focus:outline-none focus:border-white/30 transition-colors"
          />
        </div>

        <div className="flex gap-3">
          <button
            type="submit"
            className="flex-1 bg-secondary text-body font-semibold rounded-lg py-2.5 hover:opacity-90 active:opacity-80 transition-opacity cursor-pointer"
          >
            Login
          </button>
          <Link
            href="/signup"
            className="flex-1 border border-white/10 text-body rounded-lg py-2.5 hover:border-white/30 hover:text-heading transition-colors text-center"
          >
            Sign up
          </Link>
        </div>
      </form>
    </div>
  )
}
