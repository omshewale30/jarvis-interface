"use client"

import { useRef, useEffect } from "react"
import MessageList from "./MessageList"
import InputBar from "./InputBar"
import SuggestionChips from "./SuggestionChips"

const ChatContainer = ({
    hasSentFirstMessage,
    messages,
    inputValue,
    setInputValue,
    handleSendMessage,
    bottomRef,
    isLoading,
    suggestions,
    handleSuggestionClick,
}) => {
    const inputRef = useRef(null)

    useEffect(() => {
        inputRef.current?.focus()
    }, [])

    const handleKeyDown = (e) => {
        if (e.key === "Enter" && !e.shiftKey) {
            e.preventDefault()
            handleSendMessage()
        }
    }

    return (
        <div
            className="relative w-full max-w-3xl h-[85vh] mx-4 rounded-xl overflow-hidden flex flex-col z-10"
            style={{
                background: "rgba(22,18,13,0.95)",
                backdropFilter: "blur(12px)",
                WebkitBackdropFilter: "blur(12px)",
                border: "1px solid var(--color-border-subtle)",
                boxShadow: "0 8px 32px rgba(0,0,0,0.5), 0 0 0 1px rgba(200,168,130,0.04)",
            }}
        >
            {/* macOS-style terminal header */}
            <div
                className="relative flex items-center px-4 py-3 shrink-0"
                style={{
                    background: "rgba(30,24,16,0.98)",
                    borderBottom: "1px solid var(--color-border-muted)",
                }}
            >
                {/* Traffic light buttons */}
                <div className="flex items-center gap-2 mr-4">
                    <button
                        className="group w-3 h-3 rounded-full bg-[#ff5f57] flex items-center justify-center transition-all"
                        aria-label="Close"
                    >
                        <span className="opacity-0 group-hover:opacity-100 transition-opacity text-[#7a0000] leading-none" style={{ fontSize: "8px", fontWeight: 700 }}>✕</span>
                    </button>
                    <button
                        className="group w-3 h-3 rounded-full bg-[#febc2e] flex items-center justify-center transition-all"
                        aria-label="Minimize"
                    >
                        <span className="opacity-0 group-hover:opacity-100 transition-opacity text-[#7a4900] leading-none" style={{ fontSize: "8px", fontWeight: 700 }}>−</span>
                    </button>
                    <button
                        className="group w-3 h-3 rounded-full bg-[#28c840] flex items-center justify-center transition-all"
                        aria-label="Maximize"
                    >
                        <span className="opacity-0 group-hover:opacity-100 transition-opacity text-[#003d00] leading-none" style={{ fontSize: "9px", fontWeight: 700 }}>+</span>
                    </button>
                </div>

                {/* Title */}
                <div className="flex items-center gap-1.5 flex-1 justify-center">
                    <svg
                        width="12" height="12" viewBox="0 0 24 24" fill="none"
                        stroke="var(--color-primary)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
                        style={{ opacity: 0.8 }}
                    >
                        <polyline points="4 17 10 11 4 5" />
                        <line x1="12" y1="19" x2="20" y2="19" />
                    </svg>
                    <span
                        style={{
                            fontFamily: "var(--font-mono)",
                            fontSize: "11px",
                            color: "var(--color-text-meta)",
                            letterSpacing: "0.05em",
                        }}
                    >
                        jarvis — chat
                    </span>
                </div>

                {/* Spacer to balance the traffic lights */}
                <div className="w-[52px]" />
            </div>

            {/* Messages area */}
            <div
                className="relative flex-1 overflow-y-auto p-4 space-y-3 scrollbar-thin"
            >
                <MessageList messages={messages} />

                {/* Typing indicator */}
                {isLoading && (
                    <div className="flex items-center gap-1.5 ml-2 mt-2">
                        {[0, 150, 300].map((delay) => (
                            <div
                                key={delay}
                                className="w-2 h-2 rounded-full animate-bounce"
                                style={{
                                    backgroundColor: "var(--color-primary)",
                                    animationDelay: `${delay}ms`,
                                }}
                            />
                        ))}
                    </div>
                )}
                <div ref={bottomRef} className="h-0" />
            </div>

            {/* Quick prompts */}
            {!hasSentFirstMessage && (
                <div className="relative px-4 pt-2 shrink-0" style={{ borderTop: "1px solid var(--color-border-muted)" }}>
                    <SuggestionChips suggestions={suggestions} handleSuggestionClick={handleSuggestionClick} />
                </div>
            )}

            {/* Input row */}
            <div
                className="relative px-4 py-3 shrink-0"
                style={{ borderTop: "1px solid var(--color-border-muted)", background: "rgba(26,21,14,0.98)" }}
            >
                <InputBar
                    isLoading={isLoading}
                    inputValue={inputValue}
                    setInputValue={setInputValue}
                    handleSendMessage={handleSendMessage}
                    handleKeyDown={handleKeyDown}
                    inputRef={inputRef}
                />
            </div>
        </div>
    )
}

export default ChatContainer
