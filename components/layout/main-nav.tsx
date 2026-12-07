import { NavLink } from "@/components/shared/nav-link"
import { mainNav } from "@/config/nav"

export function MainNav() {
  return (
    <nav aria-label="주 메뉴" className="hidden items-center gap-6 md:flex">
      {mainNav.map((item) => (
        <NavLink key={item.href} href={item.href}>
          {item.title}
        </NavLink>
      ))}
    </nav>
  )
}
