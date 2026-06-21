import { Clock8 } from "lucide-react"
import Link from "next/link"
import styles from "./Navbar.module.css"

export default function Navbar() {
  return (
    <div className={styles.siteNav}>
      <nav>
        <header>
          <h1>Gamely</h1>
          <div>Share your gaming interests with users all around the globe!</div>
        </header>
      </nav>
    </div>
  )
}
