"use client"

import { Gamepad2 } from "lucide-react"
import SignUpForm from "@/components/auth/SignUpForm"

export default function SignupPage() {
  return (
    <div className="flex min-h-lvh">
      {/* Visual panel — hidden on mobile, shown on md+ */}
      <aside
        data-testid="welcome-panel"
        className="welcome-panel hidden md:flex md:w-1/2 flex-col justify-center items-center p-12"
      >
        <div className="text-center max-w-xs">
          <Gamepad2 className="mx-auto mb-6 size-12 text-success opacity-70" />
          <h1 className="panel-title text-5xl font-bold mb-4">Gamely!</h1>
          <p className="text-body text-base leading-relaxed">
            Share your gaming interests with users all around the globe!
          </p>
        </div>
      </aside>

      {/* Sign-up form — always visible */}
      <div className="flex-1 flex flex-col items-center justify-center p-8 bg-dark gap-8">
        {/* Mobile welcome text — hidden on md+ where the aside takes over */}
        <div data-testid="mobile-welcome" className="md:hidden text-center">
          <Gamepad2 className="mx-auto mb-3 size-10 text-success opacity-70" />
          <h1 className="panel-title text-4xl font-bold mb-2">Gamely!</h1>
          <p className="text-body text-sm leading-relaxed">
            Share your gaming interests with users all around the globe!
          </p>
        </div>

        <SignUpForm onSubmit={(data) => console.log(data)} />
      </div>
    </div>
  )
}
