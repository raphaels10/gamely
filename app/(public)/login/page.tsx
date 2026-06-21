import { Gamepad2, Lock, User } from "lucide-react"

export default function LoginPage() {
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

      {/* Login form — always visible */}
      <div className="flex-1 flex flex-col items-center justify-center p-8 bg-dark gap-8">
        {/* Mobile welcome text — hidden on md+ where the aside takes over */}
        <div data-testid="mobile-welcome" className="md:hidden text-center">
          <Gamepad2 className="mx-auto mb-3 size-10 text-success opacity-70" />
          <h1 className="panel-title text-4xl font-bold mb-2">Gamely!</h1>
          <p className="text-body text-sm leading-relaxed">
            Share your gaming interests with users all around the globe!
          </p>
        </div>

        <div
          className="w-full max-w-sm rounded-2xl border border-white/10 p-8"
          style={{ background: "radial-gradient(circle at 50% 40%, #101828 0%, #030712 70%)" }}
        >
          <h2 className="form-title mb-8">Log in to Your Account</h2>

          <div className="relative mb-4">
            <User className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-body" />
            <input
              type="text"
              placeholder="Username"
              className="w-full bg-dark/60 border border-white/10 rounded-lg pl-10 pr-4 py-2.5 text-heading placeholder:text-body/60 focus:outline-none focus:border-white/30 transition-colors"
            />
          </div>

          <div className="relative mb-6">
            <Lock className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-body" />
            <input
              type="password"
              placeholder="Password"
              className="w-full bg-dark/60 border border-white/10 rounded-lg pl-10 pr-4 py-2.5 text-heading placeholder:text-body/60 focus:outline-none focus:border-white/30 transition-colors"
            />
          </div>

          <div className="flex gap-3">
            <button className="flex-1 bg-secondary text-body font-semibold rounded-lg py-2.5 hover:opacity-90 active:opacity-80 transition-opacity cursor-pointer">
              Login
            </button>
            <button className="flex-1 border border-white/10 text-body rounded-lg py-2.5 hover:border-white/30 hover:text-heading transition-colors cursor-pointer">
              Sign up
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
