"use client"

import { BookOpen, Users, RotateCcw } from "lucide-react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
import { useAuth } from "@/components/auth-provider"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { groups } from "@/lib/store"
import { useRouter } from "next/navigation"

export function Navbar() {
  const pathname = usePathname()
  const { user, logout } = useAuth()
  const router = useRouter()

  const navItems = [
    { href: "/", label: "Books", icon: BookOpen },
    { href: "/groups", label: "Groups", icon: Users },
    { href: "/returns", label: "Returns", icon: RotateCcw },
    // Admin-only nav item
    ...(user?.role === "admin" ? [{ href: "/admin", label: "Admin", icon: BookOpen }] : []),
  ]

  const userGroups = user ? groups.filter((g) => g.members.includes(user.id)) : []

  return (
    <nav className="border-b border-border bg-card sticky top-0 z-50">
      <div className="container mx-auto px-4">
        <div className="flex h-16 items-center gap-8">
          <Link href="/" className="flex items-center gap-2 font-semibold text-lg">
            <BookOpen className="w-6 h-6 text-primary" />
            <span>LibraryHub</span>
          </Link>

          <div className="flex gap-1">
            {navItems.map((item) => {
              const Icon = item.icon
              const isActive = pathname === item.href
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "flex items-center gap-2 px-4 py-2 rounded-md text-sm font-medium transition-colors",
                    isActive
                      ? "bg-muted text-foreground"
                      : "text-muted-foreground hover:bg-muted/50 hover:text-foreground",
                  )}
                >
                  <Icon className="w-4 h-4" />
                  {item.label}
                </Link>
              )
            })}
          </div>

          <div className="ml-auto" />

          {user && (
            <DropdownMenu>
              <DropdownMenuTrigger className="outline-none">
                <div className="flex items-center gap-3">
                  <div className="text-right hidden sm:block">
                    <div className="text-sm font-medium leading-none">{user.name}</div>
                    <div className="text-xs text-muted-foreground">{user.email}</div>
                  </div>
                  <Avatar className="h-8 w-8">
                    <AvatarImage src="/placeholder-user.jpg" alt={user.name} />
                    <AvatarFallback>{user.name.charAt(0).toUpperCase()}</AvatarFallback>
                  </Avatar>
                </div>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-64">
                <DropdownMenuLabel>Profile</DropdownMenuLabel>
                <div className="px-2 pb-2">
                  <div className="text-sm font-medium">{user.name}</div>
                  <div className="text-xs text-muted-foreground">{user.email}</div>
                </div>
                <DropdownMenuSeparator />
                <DropdownMenuLabel className="text-xs text-muted-foreground">Groups</DropdownMenuLabel>
                {userGroups.length === 0 ? (
                  <div className="px-2 py-1.5 text-sm text-muted-foreground">None</div>
                ) : (
                  userGroups.map((g) => (
                    <DropdownMenuItem key={g.id} onClick={() => router.push("/groups")}>
                      {g.name}
                    </DropdownMenuItem>
                  ))
                )}
                <DropdownMenuSeparator />
                <DropdownMenuItem
                  onClick={() => {
                    logout()
                    router.replace("/login")
                  }}
                  className="text-destructive"
                >
                  Logout
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          )}
        </div>
      </div>
    </nav>
  )
}
