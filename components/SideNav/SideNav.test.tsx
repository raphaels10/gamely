import { render, screen } from "@testing-library/react"
import SideNav from "@/components/SideNav"

const mockUser = { name: "Alex Rivera", avatarUrl: undefined }

describe("SideNav", () => {
  it("renders the user name", () => {
    render(<SideNav user={mockUser} />)
    expect(screen.getByText("Alex Rivera")).toBeInTheDocument()
  })

  it("shows the initial as avatar fallback when no avatarUrl is given", () => {
    render(<SideNav user={mockUser} />)
    expect(screen.getByText("A")).toBeInTheDocument()
  })

  it("renders an img when avatarUrl is provided", () => {
    render(<SideNav user={{ name: "Alex Rivera", avatarUrl: "/avatar.png" }} />)
    const img = screen.getByRole("img", { name: "Alex Rivera" })
    expect(img).toHaveAttribute("src", "/avatar.png")
  })

  it("renders all three nav items", () => {
    render(<SideNav user={mockUser} />)
    expect(screen.getByText("Home Page")).toBeInTheDocument()
    expect(screen.getByText("My Games")).toBeInTheDocument()
    expect(screen.getByText("Friend List")).toBeInTheDocument()
  })

  it("nav items are links pointing to the correct routes", () => {
    render(<SideNav user={mockUser} />)
    expect(screen.getByRole("link", { name: /Home Page/i })).toHaveAttribute("href", "/")
    expect(screen.getByRole("link", { name: /My Games/i })).toHaveAttribute("href", "/games")
    expect(screen.getByRole("link", { name: /Friend List/i })).toHaveAttribute("href", "/friends")
  })

  it("renders the navigation landmark", () => {
    render(<SideNav user={mockUser} />)
    expect(screen.getByRole("navigation")).toBeInTheDocument()
  })
})
