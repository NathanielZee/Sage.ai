"use client"

export default function NavSidebar() {
  return (
    <div
      className="fixed top-0 h-screen flex flex-col pt-8 px-6 gap-6 overflow-y-auto"
      style={{
        left: "52px",
        width: "228px",
        backgroundColor: "#1a1a1a",
        borderLeft: "1px solid rgba(150, 150, 150, 0.2)",
      }}
    >
      {/* Grain texture overlay - same as hero section */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: `
            url("data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' result='noise' /%3E%3CfeColorMatrix in='noise' type='saturate' values='0'/%3E%3C/filter%3E%3Crect width='400' height='400' filter='url(%23noiseFilter)' opacity='0.03'/%3E%3C/svg%3E")
          `,
          backgroundSize: "400px 400px",
          opacity: 0.5,
        }}
      />

      {/* Content wrapper with relative positioning to appear above texture */}
      <div className="relative z-10 flex flex-col gap-6">
        {/* Logo Section */}
        <div className="flex items-center gap-3">
          <span
            style={{
              fontSize: "28px",
              fontWeight: "800",
              color: "#e0e0e0",
              letterSpacing: "-1px",
              fontFamily: "monospace",
            }}
          >
            SAGE.ai
          </span>
        </div>

        {/* Search Bar */}
        <div
          className="w-full px-3 py-2 rounded-lg flex items-center gap-2"
          style={{
            backgroundColor: "#0a0a0a",
            border: "1px solid rgba(150, 150, 150, 0.15)",
          }}
        >
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            style={{ color: "#666666" }}
          >
            <circle cx="11" cy="11" r="8" />
            <path d="m21 21-4.35-4.35" />
          </svg>
          <input
            type="text"
            placeholder="Search..."
            className="flex-1 bg-transparent outline-none text-sm"
            style={{
              color: "#999999",
              fontSize: "13px",
            }}
          />
        </div>

        {/* Recent Section */}
        <div className="flex flex-col gap-3">
          <span
            style={{
              fontSize: "12px",
              fontWeight: "600",
              color: "#666666",
              textTransform: "uppercase",
              letterSpacing: "0.5px",
            }}
          >
            Recent
          </span>
          <div
            style={{
              fontSize: "13px",
              color: "#555555",
              textAlign: "center",
              paddingTop: "12px",
              paddingBottom: "12px",
            }}
          >
            Nothing yet
          </div>
        </div>
      </div>
    </div>
  )
}
