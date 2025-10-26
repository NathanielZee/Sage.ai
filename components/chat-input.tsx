"use client"

import { useState, useRef, useEffect } from "react"
import { Plus, Microphone, ArrowUp } from "phosphor-react"

const WaveformIcon = ({ size = 18, weight = "bold" }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 256 256"
    width={size}
    height={size}
    fill="none"
    stroke="currentColor"
    strokeLinecap="round"
    strokeLinejoin="round"
    strokeWidth="16"
  >
    <line x1="48" y1="96" x2="48" y2="160" />
    <line x1="88" y1="32" x2="88" y2="224" />
    <line x1="128" y1="64" x2="128" y2="192" />
    <line x1="168" y1="96" x2="168" y2="160" />
    <line x1="208" y1="80" x2="208" y2="176" />
  </svg>
)

interface ChatInputProps {
  onSend: (message: string) => void
}

const ChatInput = ({ onSend }: ChatInputProps) => {
  const [message, setMessage] = useState("")
  const [isTyping, setIsTyping] = useState(false)
  const textareaRef = useRef<HTMLTextAreaElement>(null)

  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = "auto"
      const scrollHeight = textareaRef.current.scrollHeight
      const newHeight = Math.min(scrollHeight, 160)
      textareaRef.current.style.height = `${newHeight}px`
    }
  }, [message])

  const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setMessage(e.target.value)
    setIsTyping(e.target.value.length > 0)
  }

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault()
      handleSend()
    }
  }

  const handleSend = () => {
    if (message.trim()) {
      onSend(message.trim())
      setMessage("")
      setIsTyping(false)
      if (textareaRef.current) {
        textareaRef.current.style.height = "auto"
      }
    }
  }

  return (
    <div
      className="relative"
      style={{
        width: "100%",
        maxWidth: "600px",
        margin: "0 auto",
      }}
    >
      {/* Animated border overlay (only when typing) */}
      {isTyping && (
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            borderRadius: "24px",
            padding: "1px",
            background:
              "linear-gradient(90deg, rgba(255,255,255,0.2), rgba(255,255,255,0.6), rgba(255,255,255,0.2), rgba(255,255,255,0.6), rgba(255,255,255,0.2))",
            backgroundSize: "200% 100%",
            animation: "shimmer 3s linear infinite",
            WebkitMask:
              "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
            WebkitMaskComposite: "xor",
            maskComposite: "exclude",
          }}
        />
      )}

      {/* Input container */}
      <div
        className="flex items-end gap-1 px-3 py-2 md:px-4 md:py-2 relative"
        style={{
          backgroundColor: "#1a1a1a",
          border: isTyping
            ? "1px solid rgba(255, 255, 255, 0.4)"
            : "1px solid rgba(255, 255, 255, 0.2)",
          borderRadius: "24px",
          transition: "border-color 0.3s ease",
        }}
      >
        {/* Plus Button */}
        <button
          className="flex items-center justify-center flex-shrink-0 transition-colors duration-200"
          style={{
            minWidth: "32px",
            minHeight: "32px",
            borderRadius: "50%",
            background: "transparent",
            border: "none",
            color: "#9ca3af",
            cursor: "pointer",
            alignSelf: "flex-end",
            marginBottom: "2px",
          }}
          onMouseEnter={(e) => (e.currentTarget.style.color = "#ffffff")}
          onMouseLeave={(e) => (e.currentTarget.style.color = "#9ca3af")}
        >
          <Plus size={18} weight="bold" />
        </button>

        {/* Textarea */}
        <textarea
          ref={textareaRef}
          value={message}
          onChange={handleChange}
          onKeyDown={handleKeyDown}
          placeholder="Ask anything"
          rows={1}
          className="flex-1 resize-none outline-none"
          style={{
            backgroundColor: "transparent",
            border: "none",
            color: "#ffffff",
            fontSize: "14px",
            fontFamily: "Inter, system-ui, sans-serif",
            lineHeight: "1.5",
            padding: "8px 8px",
            overflowY: "auto",
            scrollbarWidth: "thin",
            scrollbarColor: "#2a2a2a transparent",
            minHeight: "24px",
            maxHeight: "160px",
          }}
        />

        {/* Microphone Button */}
        <button
          className="flex items-center justify-center flex-shrink-0 transition-colors duration-200"
          style={{
            minWidth: "32px",
            minHeight: "32px",
            borderRadius: "50%",
            background: "transparent",
            border: "none",
            color: "#9ca3af",
            cursor: "pointer",
            alignSelf: "flex-end",
            marginBottom: "2px",
          }}
          onMouseEnter={(e) => (e.currentTarget.style.color = "#ffffff")}
          onMouseLeave={(e) => (e.currentTarget.style.color = "#9ca3af")}
        >
          <Microphone size={18} weight="bold" />
        </button>

        {/* Dynamic Right Icon */}
        {message.length === 0 ? (
          <button
            className="flex items-center justify-center flex-shrink-0 transition-all duration-150"
            style={{
              minWidth: "32px",
              minHeight: "32px",
              borderRadius: "50%",
              background: "transparent",
              border: "none",
              color: "#9ca3af",
              cursor: "pointer",
              opacity: 1,
              transform: "scale(1)",
              alignSelf: "flex-end",
              marginBottom: "2px",
            }}
            onMouseEnter={(e) => (e.currentTarget.style.color = "#ffffff")}
            onMouseLeave={(e) => (e.currentTarget.style.color = "#9ca3af")}
          >
            <WaveformIcon size={18} />
          </button>
        ) : (
          <button
            className="flex items-center justify-center flex-shrink-0 transition-all duration-150"
            onClick={handleSend}
            style={{
              minWidth: "32px",
              minHeight: "32px",
              borderRadius: "50%",
              background: "#ffffff",
              border: "none",
              color: "#000000",
              cursor: "pointer",
              opacity: 1,
              transform: "scale(1)",
              alignSelf: "flex-end",
              marginBottom: "2px",
            }}
            onMouseEnter={(e) => (e.currentTarget.style.opacity = "0.8")}
            onMouseLeave={(e) => (e.currentTarget.style.opacity = "1")}
          >
            <ArrowUp size={18} weight="bold" />
          </button>
        )}
      </div>

      <style jsx>{`
        textarea::-webkit-scrollbar {
          width: 4px;
        }

        textarea::-webkit-scrollbar-track {
          background: transparent;
          border-radius: 10px;
        }

        textarea::-webkit-scrollbar-thumb {
          background: #2a2a2a;
          border-radius: 10px;
          border: 1px solid rgba(255, 255, 255, 0.1);
        }

        textarea::-webkit-scrollbar-thumb:hover {
          background: #3a3a3a;
        }

        textarea::placeholder {
          color: #6b7280;
        }

        @keyframes shimmer {
          0% {
            background-position: 0% 0;
          }
          100% {
            background-position: 200% 0;
          }
        }
      `}</style>
    </div>
  )
}

export default ChatInput