import './globals.css'

export const metadata = {
  title: 'Hot Rodz App',
  description: 'Shop Management System',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}