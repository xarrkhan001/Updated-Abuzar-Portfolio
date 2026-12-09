import type React from "react"
import type { Metadata } from "next"
import { Outfit } from "next/font/google"
import "./globals.css"
import { ThemeProvider } from "@/components/theme-provider"

const outfit = Outfit({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "Abuzar Waris Khan | Full Stack Developer & Software Engineer",
  description:
    "Portfolio of Abuzar Waris Khan — Full Stack Developer with 3+ years of experience in React.js, Next.js, Vue.js, TypeScript, Node.js, PostgreSQL, MongoDB, Electron.js, and Docker.",
  generator: 'v0.dev'
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={outfit.className}>
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
          forcedTheme={undefined}
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  )
}



import './globals.css'