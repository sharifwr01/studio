"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { LayoutDashboard, Users, UtensilsCrossed, Wallet, Receipt, ClipboardList, Bell } from "lucide-react"

const navItems = [
  { href: "/", label: "Dashboard", icon: LayoutDashboard },
  { href: "/members", label: "Members", icon: Users },
  { href: "/meals", label: "Meals", icon: UtensilsCrossed },
  { href: "/expenses", label: "Expenses", icon: Wallet },
  { href: "/payments", label: "Payments", icon: Receipt },
  { href: "/tasks", label: "Tasks", icon: ClipboardList },
  { href: "/notifications", label: "Notifications", icon: Bell },
]

export default function MainNav() {
  const pathname = usePathname()

  return (
    <nav className="flex flex-col gap-2 p-4">
      {navItems.map((item) => (
        <Link key={item.href} href={item.href} legacyBehavior passHref>
          <Button
            variant={pathname === item.href ? "secondary" : "ghost"}
            className="justify-start"
          >
            <item.icon className="mr-2 h-4 w-4" />
            {item.label}
          </Button>
        </Link>
      ))}
    </nav>
  )
}
