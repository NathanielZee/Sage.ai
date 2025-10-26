"use client"

import { useState } from "react"
import ChatInput from "./chat-input"
import MessageList from "./message-list"
import { Sparkle } from "phosphor-react"
import { Message } from "@/types/message"

interface HeroCardProps {
  sidebarOpen: boolean
}

export default function HeroCard({ sidebarOpen }: HeroCardProps) {
  const [messages, setMessages] = useState<Message[]>([])
  const [isAiTyping, setIsAiTyping] = useState(false)

  const quickActions = [
    { id: 1, text: "Write something" },
    { id: 2, text: "Run a task" },
    { id: 3, text: "Check my schedule" },
  ]

  // FASTER letter by letter streaming
  const streamMessage = async (content: string, messageId: string) => {
    const characters = content.split("")
    let currentText = ""

    for (let i = 0; i < characters.length; i++) {
      currentText += characters[i]
      
      setMessages((prev) =>
        prev.map((msg) =>
          msg.id === messageId ? { ...msg, content: currentText } : msg
        )
      )

      // FASTER - 10ms per character (was 15ms)
      await new Promise((resolve) => setTimeout(resolve, 10))
    }

    // Mark streaming as complete
    setMessages((prev) =>
      prev.map((msg) =>
        msg.id === messageId ? { ...msg, isStreaming: false } : msg
      )
    )
    setIsAiTyping(false)
  }

  const handleSendMessage = async (content: string) => {
    // Add user message
    const userMessage: Message = {
      id: Date.now().toString(),
      role: "user",
      content,
      timestamp: new Date(),
    }
    
    setMessages((prev) => [...prev, userMessage])
    
    // Wait before AI responds
    await new Promise((resolve) => setTimeout(resolve, 600))

    // Show AI is typing
    setIsAiTyping(true)

    // Create AI message placeholder
    const aiMessageId = (Date.now() + 1).toString()
    const aiMessage: Message = {
      id: aiMessageId,
      role: "assistant",
      content: "",
      timestamp: new Date(),
      isStreaming: true,
    }
    setMessages((prev) => [...prev, aiMessage])

    // Demo AI response with markdown
    const demoResponse = `Sure! I'd be happy to help you with that. Here's an example:

**This is bold text** and *this is italic*.

Here's a simple code example:

\`\`\`python
def greet(name):
    return f"Hello, {name}!"

print(greet("Zino"))
\`\`\`

You can also use inline code like \`const x = 10\` in your explanations.

Here's a list:
- First item
- Second item
- Third item

Let me know if you need anything else!`

    // Stream the response letter by letter
    await streamMessage(demoResponse, aiMessageId)
  }

  const handleQuickAction = (text: string) => {
    handleSendMessage(text)
  }

  return (
    <div
      className="relative overflow-hidden flex flex-col transition-all duration-300"
      style={{
        marginTop: "16px",
        marginLeft: sidebarOpen ? "280px" : "52px",
        marginRight: "16px",
        marginBottom: "0",
        borderTopLeftRadius: "24px",
        borderTopRightRadius: "24px",
        backgroundColor: "#000000",
        boxShadow: `-8px 0 32px rgba(0,0,0,0.5)`,
        height: "calc(100vh - 16px)",
        border: "1px solid rgba(150, 150, 150, 0.2)",
      }}
    >
      {/* Grain texture overlay */}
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

      {/* Conditional rendering: Empty state OR Chat */}
      {messages.length === 0 ? (
        // Empty State Content
        <div className="flex-1 flex flex-col items-center justify-center px-6 pb-20">
          {/* Greeting Section */}
          <div className="text-center mb-8">
            <p
              className="text-4xl md:text-5xl mb-2 font-normal"
              style={{
                color: "#2a2a2a",
                fontFamily: "Inter, system-ui, sans-serif",
                margin: 0,
              }}
            >
              Hey Zino!
            </p>
            <p
              className="text-4xl md:text-5xl mb-2 font-normal"
              style={{
                color: "#ffffff",
                fontFamily: "Inter, system-ui, sans-serif",
                lineHeight: "1.2",
                margin: 0,
              }}
            >
              How can I help
              <br />
              you today?
            </p>
          </div>

          {/* Quick Action Cards */}
          <div className="flex gap-3 flex-wrap justify-center max-w-2xl">
            {quickActions.map((action) => (
              <button
                key={action.id}
                onClick={() => handleQuickAction(action.text)}
                className="group transition-all duration-200"
                style={{
                  background: "transparent",
                  border: "1px solid rgba(255, 255, 255, 0.3)",
                  borderRadius: "16px",
                  padding: "16px 20px",
                  cursor: "pointer",
                  minWidth: "160px",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = "rgba(255, 255, 255, 0.8)"
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = "rgba(255, 255, 255, 0.3)"
                }}
              >
                <div className="flex flex-col items-start gap-2">
                  <Sparkle
                    size={20}
                    weight="fill"
                    style={{
                      color: "#ffffff",
                    }}
                  />
                  <span
                    className="text-sm whitespace-nowrap"
                    style={{
                      color: "#ffffff",
                      fontFamily: "Inter, system-ui, sans-serif",
                      textAlign: "left",
                    }}
                  >
                    {action.text}
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>
      ) : (
        // Chat View - Messages
        <MessageList messages={messages} />
      )}

      {/* Chat Input at bottom - ABSOLUTE POSITIONED */}
      <div
        className="absolute z-10 flex justify-center pb-6 px-6"
        style={{
          bottom: 0,
          left: 0,
          right: 0,
        }}
      >
        <ChatInput onSend={handleSendMessage} />
      </div>
    </div>
  )
}