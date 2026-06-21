import { Home, Gamepad2, Users } from "lucide-react"
import Link from "next/link"
import styles from "./SideNav.module.css"

interface SideNavUser {
  name: string
  avatarUrl?: string
}

interface SideNavProps {
  user: SideNavUser
}

const NAV_ITEMS = [
  { label: "Home Page",    href: "/",       icon: Home      },
  { label: "My Games",     href: "/games",  icon: Gamepad2  },
  { label: "Friend List",  href: "/friends",icon: Users     },
]

export default function SideNav({ user }: SideNavProps) {
  return (
    <aside className={styles.sideNav} aria-label="Main navigation">
      <div className={styles.profile}>
        <div className={styles.avatar}>
          {user.avatarUrl ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={user.avatarUrl} alt={user.name} />
          ) : (
            <span className={styles.avatarFallback} aria-hidden="true">
              {user.name.charAt(0).toUpperCase()}
            </span>
          )}
        </div>
        <span className={styles.userName}>{user.name}</span>
      </div>

      <div className={styles.divider} />

      <nav>
        <ul className={styles.navList}>
          {NAV_ITEMS.map(({ label, href, icon: Icon }) => (
            <li key={href}>
              <Link href={href} className={styles.navItem}>
                <Icon size={17} strokeWidth={1.75} />
                <span>{label}</span>
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </aside>
  )
}
