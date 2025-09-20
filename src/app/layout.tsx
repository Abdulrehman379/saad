import './globals.css'
import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Website Three',
  description: 'Teesri simple Next.js website with Tailwind CSS',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="min-h-screen flex flex-col bg-gray-50 text-gray-900">
        <header className="bg-indigo-600 text-white">
          <div className="max-w-5xl mx-auto flex justify-between items-center p-4">
            <h1 className="text-xl font-bold">Website 3</h1>
            <nav className="space-x-4">
              <Link href="/" className="hover:underline">Home</Link>
              <Link href="/about" className="hover:underline">About</Link>
              <Link href="/contact" className="hover:underline">Contact</Link>
            </nav>
          </div>
        </header>

        <main className="flex-1 max-w-5xl mx-auto p-6">{children}</main>

        <footer className="bg-indigo-100 text-center p-4">
          © {new Date().getFullYear()} Website 3 — All rights reserved
        </footer>
      </body>
    </html>
  )
}
