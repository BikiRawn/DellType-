import { mainNav } from "@/data/navigation";
import { NavLink } from "@/components/navigation/nav-link";

/** Centred primary navigation for desktop (xl and up). */
export function DesktopNav() {
  return (
    <ul className="hidden items-center gap-1 xl:flex">
      {mainNav.map((item) => (
        <li key={item.href}>
          <NavLink
            href={item.href}
            className="rounded-full px-3 py-2 text-sm font-medium transition-colors"
            activeClassName="text-foreground"
            inactiveClassName="text-muted-foreground hover:text-foreground"
          >
            {item.label}
          </NavLink>
        </li>
      ))}
    </ul>
  );
}
