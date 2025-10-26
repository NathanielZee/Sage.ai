"use client"

import { Message } from "@/types/message"
import ReactMarkdown from "react-markdown"
import { Highlight, themes } from "prism-react-renderer"
import { motion } from "framer-motion"

interface MessageItemProps {
  message: Message
  index: number
  isLatest: boolean
}

export default function MessageItem({ message, index, isLatest }: MessageItemProps) {
  const isUser = message.role === "user"

  return (
    <motion.div
      initial={isLatest ? { opacity: 0, y: 20 } : false}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.4,
        delay: index * 0.1,
        ease: [0.25, 0.1, 0.25, 1],
      }}
      style={{
        display: "flex",
        justifyContent: "center",
        width: "100%",
        marginBottom: isUser ? "24px" : "0",
      }}
    >
      <div
        style={{
          color: isUser ? "#666666" : "#ffffff",
          width: "100%",
          maxWidth: "568px", // Reduced from 600px to match input better!
          fontSize: isUser ? "15px" : "16px",
          fontFamily: "Inter, system-ui, sans-serif",
          lineHeight: "1.6",
          wordWrap: "break-word",
          overflowWrap: "break-word",
          wordBreak: "break-word",
        }}
      >
        {isUser ? (
          // User message - plain text, no background
          <p 
            style={{ 
              margin: 0, 
              whiteSpace: "pre-wrap",
              wordWrap: "break-word",
              overflowWrap: "break-word",
            }}
          >
            {message.content}
          </p>
        ) : (
          // AI message - with markdown support, no background
          <div className="markdown-content">
            <ReactMarkdown
              components={{
                // Code blocks
                code: ({ node, inline, className, children, ...props }: any) => {
                  const match = /language-(\w+)/.exec(className || "")
                  return !inline && match ? (
                    <Highlight
                      theme={themes.vsDark}
                      code={String(children).replace(/\n$/, "")}
                      language={match[1]}
                    >
                      {({ className, style, tokens, getLineProps, getTokenProps }) => (
                        <pre
                          style={{
                            ...style,
                            backgroundColor: "#1a1a1a",
                            padding: "1rem",
                            borderRadius: "8px",
                            overflow: "auto",
                            overflowX: "auto",
                            margin: "12px 0",
                            maxWidth: "100%",
                          }}
                        >
                          {tokens.map((line, i) => (
                            <div key={i} {...getLineProps({ line })}>
                              {line.map((token, key) => (
                                <span key={key} {...getTokenProps({ token })} />
                              ))}
                            </div>
                          ))}
                        </pre>
                      )}
                    </Highlight>
                  ) : (
                    <code
                      style={{
                        backgroundColor: "#1a1a1a",
                        padding: "2px 6px",
                        borderRadius: "4px",
                        fontSize: "0.9em",
                        fontFamily: "monospace",
                        color: "#ffffff",
                      }}
                      {...props}
                    >
                      {children}
                    </code>
                  )
                },
                // Paragraphs
                p: ({ children }) => (
                  <p 
                    style={{ 
                      margin: "0 0 12px 0", 
                      lineHeight: "1.6",
                      wordWrap: "break-word",
                      overflowWrap: "break-word",
                    }}
                  >
                    {children}
                  </p>
                ),
                // Lists
                ul: ({ children }) => (
                  <ul style={{ margin: "8px 0", paddingLeft: "20px" }}>
                    {children}
                  </ul>
                ),
                ol: ({ children }) => (
                  <ol style={{ margin: "8px 0", paddingLeft: "20px" }}>
                    {children}
                  </ol>
                ),
                li: ({ children }) => (
                  <li style={{ margin: "4px 0" }}>{children}</li>
                ),
                // Bold
                strong: ({ children }) => (
                  <strong style={{ fontWeight: 600, color: "#ffffff" }}>
                    {children}
                  </strong>
                ),
                // Links
                a: ({ href, children }) => (
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      color: "#ffffff",
                      textDecoration: "underline",
                      wordBreak: "break-all",
                    }}
                  >
                    {children}
                  </a>
                ),
              }}
            >
              {message.content}
            </ReactMarkdown>
          </div>
        )}
      </div>

      <style jsx global>{`
        .markdown-content {
          word-wrap: break-word;
          overflow-wrap: break-word;
          max-width: 100%;
        }

        .markdown-content p:last-child {
          margin-bottom: 0;
        }
        
        .markdown-content pre {
          margin: 12px 0;
          border-radius: 8px;
          overflow-x: auto;
          max-width: 100%;
        }
        
        .markdown-content code {
          font-family: 'Fira Code', 'Courier New', monospace;
        }
      `}</style>
    </motion.div>
  )
}