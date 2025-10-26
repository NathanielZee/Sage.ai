"use client"

import { useState } from "react"
import HeroCard from "@/components/hero-card"
import Sidebar from "@/components/sidebar"
import NavSidebar from "@/components/nav-sidebar"

export default function Home() {
  const [sidebarOpen, setSidebarOpen] = useState(false)

  return (
    <main
      className="w-full h-screen overflow-hidden"
      style={{
        backgroundColor: "#1a1a1a",
        backgroundImage: `
          url("data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' result='noise' /%3E%3CfeColorMatrix in='noise' type='saturate' values='0'/%3E%3C/filter%3E%3Crect width='400' height='400' filter='url(%23noiseFilter)' opacity='0.03'/%3E%3C/svg%3E")
        `,
        backgroundSize: "400px 400px",
      }}
    >
      {sidebarOpen && <NavSidebar />}
      <Sidebar onMenuClick={() => setSidebarOpen(!sidebarOpen)} sidebarOpen={sidebarOpen} />
      <HeroCard sidebarOpen={sidebarOpen} />
    </main>
  )
}
