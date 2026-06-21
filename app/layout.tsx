import type { Metadata } from "next"
import "@/app/globals.css"
import Navbar from "@/components/Navbar"

export const metadata: Metadata = {
  title: "Gamely",
  description: "Share your gaming interests with users all around the globe!",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body>
        {children}
      </body>
    </html>
  )
}