"use client"

import { Send } from "lucide-react"

const InputBar = ({ inputValue, setInputValue, handleSendMessage, handleKeyDown, inputRef, isLoading }) => {
    const hasInput = inputValue.trim().length > 0

    return (
        <div className="flex items-center gap-2">
            {/* Terminal prompt glyph */}
            <span
                style={{
                    fontFamily: "var(--font-mono)",
                    fontSize: "16px",
                    color: "var(--color-primary)",
                    userSelect: "none",
                    lineHeight: 1,
                    opacity: 0.9,
                }}
            >
                ›
            </span>

            {/* Text input */}
            <input
                disabled={isLoading}
                ref={inputRef}
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Ask me anything about Om..."
                style={{
                    fontFamily: "var(--font-mono)",
                    fontSize: "13px",
                    color: "var(--color-text-muted)",
                    caretColor: "var(--color-primary)",
                }}
                className="flex-1 bg-transparent outline-none placeholder-[#9a8f7a]/60 disabled:opacity-50"
            />

            {/* Send button */}
            <button
                onClick={handleSendMessage}
                disabled={isLoading || !hasInput}
                style={hasInput ? {
                    backgroundColor: "var(--color-primary)",
                    boxShadow: "var(--shadow-button)",
                } : {
                    backgroundColor: "rgba(200,168,130,0.12)",
                }}
                className={`p-1.5 rounded-md transition-all duration-200 shrink-0 ${
                    hasInput
                        ? "hover:scale-105 active:scale-95"
                        : "opacity-40 cursor-not-allowed"
                }`}
            >
                <Send
                    size={15}
                    style={{ color: hasInput ? "#16120d" : "var(--color-text-meta)" }}
                />
            </button>
        </div>
    )
}

export default InputBar
