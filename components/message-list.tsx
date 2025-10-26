"use client"

import { Message } from "@/types/message"
import MessageItem from "./message-item"
import { useEffect, useRef } from "react"
import { motion, AnimatePresence } from "framer-motion"

interface MessageListProps {
  messages: Message[]
}

export default function MessageList({ messages }: MessageListProps) {
  const scrollRef = useRef<HTMLDivElement>(null)
  const prevMessageCountRef = useRef(0)

  // Group messages into exchanges (user + AI pairs)
  const exchanges: Message[][] = []
  for (let i = 0; i < messages.length; i += 2) {
    const exchange = [messages[i]]
    if (messages[i + 1]) {
      exchange.push(messages[i + 1])
    }
    exchanges.push(exchange)
  }

  // SMOOTH scroll when NEW message is added
  useEffect(() => {
    if (scrollRef.current && messages.length > prevMessageCountRef.current) {
      scrollRef.current.scrollTo({
        top: scrollRef.current.scrollHeight,
        behavior: "smooth",
      })
      prevMessageCountRef.current = messages.length
    }
  }, [messages.length])

  return (
    <div
      ref={scrollRef}
      style={{
        flex: 1,
        overflowY: "auto",
        overflowX: "hidden",
        display: "flex",
        flexDirection: "column",
        scrollbarWidth: "thin",
        scrollbarColor: "#2a2a2a transparent",
      }}
    >
      <AnimatePresence mode="popLayout">
        {exchanges.map((exchange, exchangeIndex) => {
          const isLatestExchange = exchangeIndex === exchanges.length - 1
          
          return (
            <motion.div
              key={`exchange-${exchangeIndex}`}
              initial={isLatestExchange ? { opacity: 0, y: 50 } : false}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.5,
                ease: [0.25, 0.1, 0.25, 1],
              }}
              style={{
                minHeight: isLatestExchange ? "100vh" : "auto",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "flex-start",
                paddingTop: "24px",
                paddingBottom: isLatestExchange ? "120px" : "20px",
                flexShrink: 0,
              }}
            >
              {/* Messages container */}
              <div style={{ 
                width: "100%",
                maxWidth: "568px", // Match new message width!
                paddingLeft: "0",
                paddingRight: "0",
              }}>
                {exchange.map((message, msgIndex) => (
                  <MessageItem
                    key={message.id}
                    message={message}
                    index={msgIndex}
                    isLatest={isLatestExchange && msgIndex === exchange.length - 1}
                  />
                ))}
              </div>

              {/* Spacer ONLY for latest exchange */}
              {isLatestExchange && <div style={{ flex: 1 }} />}

              {/* Black separator line */}
              {!isLatestExchange && (
                <div
                  style={{
                    width: "100%",
                    maxWidth: "568px", // Match message width!
                    height: "1px",
                    backgroundColor: "#000000",
                    marginTop: "20px",
                    marginBottom: "0",
                  }}
                />
              )}
            </motion.div>
          )
        })}
      </AnimatePresence>

      <style jsx>{`
        div::-webkit-scrollbar {
          width: 6px;
        }

        div::-webkit-scrollbar-track {
          background: transparent;
          border-radius: 10px;
        }

        div::-webkit-scrollbar-thumb {
          background: #2a2a2a;
          border-radius: 10px;
          border: 1px solid rgba(255, 255, 255, 0.1);
        }

        div::-webkit-scrollbar-thumb:hover {
          background: #3a3a3a;
        }
      `}</style>
    </div>
  )
}