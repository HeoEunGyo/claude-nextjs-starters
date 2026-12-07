"use client"

import { useState } from "react"
import { MenuIcon } from "lucide-react"

import { NavLink } from "@/components/shared/nav-link"
import { Button } from "@/components/ui/button"
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"
import { mainNav } from "@/config/nav"
import { siteConfig } from "@/config/site"

export function MobileNav() {
  const [open, setOpen] = useState(false)

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger
        render={
          <Button
            variant="ghost"
            size="icon"
            className="md:hidden"
            aria-label="메뉴 열기"
          />
        }
      >
        <MenuIcon />
      </SheetTrigger>
      <SheetContent side="left">
        <SheetHeader>
          <SheetTitle>{siteConfig.name}</SheetTitle>
          <SheetDescription>메뉴</SheetDescription>
        </SheetHeader>
        <nav aria-label="모바일 메뉴" className="flex flex-col gap-4 px-4">
          {mainNav.map((item) => (
            <NavLink
              key={item.href}
              href={item.href}
              className="text-base"
              onClick={() => setOpen(false)}
            >
              {item.title}
            </NavLink>
          ))}
        </nav>
      </SheetContent>
    </Sheet>
  )
}
