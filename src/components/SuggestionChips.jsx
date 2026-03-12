"use client"

const SuggestionChips = ({ suggestions, handleSuggestionClick }) => {
    return (
        <div className="flex flex-wrap gap-2 py-2">
            {suggestions.map((suggestion, index) => (
                <button
                    key={index}
                    onClick={() => handleSuggestionClick(suggestion)}
                    style={{
                        fontFamily: "var(--font-mono)",
                        fontSize: "11px",
                        letterSpacing: "0.03em",
                        backgroundColor: "rgba(200,168,130,0.06)",
                        color: "var(--color-text-subtle)",
                        border: "1px solid var(--color-border-subtle)",
                    }}
                    className="px-3 py-1.5 rounded-full transition-all duration-200 hover:border-[var(--color-primary)] hover:text-[var(--color-primary)] hover:bg-[rgba(200,168,130,0.1)] hover:shadow-[0_0_10px_rgba(200,168,130,0.12)]"
                >
                    {suggestion}
                </button>
            ))}
        </div>
    )
}

export default SuggestionChips
