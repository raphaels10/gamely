"use client"

import { useState } from "react"
import { Lock, Mail, User } from "lucide-react"

interface SignUpFormProps {
  onSubmit?: (data: {
    username: string
    email: string
    password: string
    confirmPassword: string
  }) => void
}

export default function SignUpForm({ onSubmit }: SignUpFormProps) {
  const [username, setUsername] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [confirmPassword, setConfirmPassword] = useState("")

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    onSubmit?.({ username, email, password, confirmPassword })
  }

  return (
    <div
      className="w-full max-w-sm rounded-2xl border border-white/10 p-8"
      style={{ background: "radial-gradient(circle at 50% 40%, #101828 0%, #030712 70%)" }}
    >
      <h2 className="form-title mb-8">Create an Account</h2>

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

        <div className="relative mb-4">
          <Mail className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-body" />
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full bg-dark/60 border border-white/10 rounded-lg pl-10 pr-4 py-2.5 text-heading placeholder:text-body/60 focus:outline-none focus:border-white/30 transition-colors"
          />
        </div>

        <div className="relative mb-4">
          <Lock className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-body" />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full bg-dark/60 border border-white/10 rounded-lg pl-10 pr-4 py-2.5 text-heading placeholder:text-body/60 focus:outline-none focus:border-white/30 transition-colors"
          />
        </div>

        <div className="relative mb-6">
          <Lock className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-body" />
          <input
            type="password"
            placeholder="Confirm Password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            className="w-full bg-dark/60 border border-white/10 rounded-lg pl-10 pr-4 py-2.5 text-heading placeholder:text-body/60 focus:outline-none focus:border-white/30 transition-colors"
          />
        </div>

        <button
          type="submit"
          className="w-full bg-secondary text-body font-semibold rounded-lg py-2.5 hover:opacity-90 active:opacity-80 transition-opacity cursor-pointer"
        >
          Sign up
        </button>
      </form>
    </div>
  )
}
