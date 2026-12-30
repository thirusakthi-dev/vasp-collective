export interface NavItem {
  href: string;
  label: string;
}

export const navItems: NavItem[] = [
  { href: "/", label: "Home" },
  { href: "/works", label: "Works" },
  { href: "/studio", label: "Studio" },
  { href: "/contact", label: "Contact" },
];
