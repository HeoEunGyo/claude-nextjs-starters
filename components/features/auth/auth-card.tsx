import Link from "next/link"

import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"

type AuthCardProps = {
  title: string
  description: string
  footerText: string
  footerLink: { href: string; label: string }
  children: React.ReactNode
}

export function AuthCard({
  title,
  description,
  footerText,
  footerLink,
  children,
}: AuthCardProps) {
  return (
    <Card>
      <CardHeader className="text-center">
        <CardTitle className="text-xl">
          <h1>{title}</h1>
        </CardTitle>
        <CardDescription>{description}</CardDescription>
      </CardHeader>
      <CardContent>{children}</CardContent>
      <CardFooter className="justify-center gap-1 text-sm text-muted-foreground">
        {footerText}
        <Link
          href={footerLink.href}
          className="font-medium text-foreground underline underline-offset-4"
        >
          {footerLink.label}
        </Link>
      </CardFooter>
    </Card>
  )
}
