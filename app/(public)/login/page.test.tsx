import { render, screen } from "@testing-library/react"
import LoginPage from "./page"

describe("LoginPage", () => {
  it("renders username and password fields", () => {
    render(<LoginPage />)
    expect(screen.getByPlaceholderText("Username")).toBeInTheDocument()
    expect(screen.getByPlaceholderText("Password")).toBeInTheDocument()
  })

  it("renders login button and sign up link", () => {
    render(<LoginPage />)
    expect(screen.getByRole("button", { name: "Login" })).toBeInTheDocument()
    expect(screen.getByRole("link", { name: "Sign up" })).toHaveAttribute("href", "/signup")
  })

  it("hides the desktop visual panel on mobile", () => {
    render(<LoginPage />)
    const panel = screen.getByTestId("welcome-panel")
    // `hidden` sets display:none at base (mobile-first); `md:flex` only applies on md+ screens
    expect(panel).toHaveClass("hidden")
    expect(panel).not.toHaveClass("flex")
  })

  it("shows the mobile welcome text on mobile", () => {
    render(<LoginPage />)
    const mobileWelcome = screen.getByTestId("mobile-welcome")
    // rendered in DOM for mobile; `md:hidden` hides it on larger screens
    expect(mobileWelcome).toBeInTheDocument()
    expect(mobileWelcome).toHaveClass("md:hidden")
  })
})
