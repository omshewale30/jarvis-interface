"use client"

import { motion, AnimatePresence } from "framer-motion"

const SourceDetailsModal = ({ isOpen, onClose, sources, sourceDetails }) => {
    if (!isOpen) return null

    return (
        <AnimatePresence>
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 z-50 flex items-center justify-center p-4"
                style={{ backgroundColor: "rgba(0,0,0,0.6)", backdropFilter: "blur(4px)" }}
                onClick={onClose}
            >
                <motion.div
                    initial={{ scale: 0.95, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0.95, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                    className="max-w-2xl w-full max-h-[80vh] overflow-hidden rounded-xl"
                    style={{
                        background: "var(--color-bg-surface)",
                        border: "1px solid var(--color-border-subtle)",
                        boxShadow: "var(--shadow-strong)",
                    }}
                    onClick={(e) => e.stopPropagation()}
                >
                    {/* Header */}
                    <div
                        className="flex items-center justify-between px-5 py-4"
                        style={{ borderBottom: "1px solid var(--color-border-muted)" }}
                    >
                        <h3
                            style={{
                                fontFamily: "var(--font-heading)",
                                fontSize: "18px",
                                color: "var(--color-text-primary)",
                                fontWeight: 400,
                            }}
                        >
                            Sources &amp; References
                        </h3>
                        <button
                            onClick={onClose}
                            style={{ color: "var(--color-text-meta)" }}
                            className="transition-colors hover:text-[var(--color-primary)] p-1 rounded"
                        >
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 18L18 6M6 6l12 12" />
                            </svg>
                        </button>
                    </div>

                    {/* Content */}
                    <div className="p-5 overflow-y-auto max-h-[calc(80vh-72px)] scrollbar-thin space-y-3">
                        {sources && sources.length > 0 ? (
                            sources.map((source, index) => (
                                <div
                                    key={index}
                                    className="rounded-lg p-4"
                                    style={{
                                        background: "var(--color-bg-elevated)",
                                        border: "1px solid var(--color-border-subtle)",
                                    }}
                                >
                                    <div className="flex items-center gap-2 mb-2">
                                        <span
                                            className="inline-flex items-center px-2 py-0.5 rounded-md uppercase"
                                            style={{
                                                fontFamily: "var(--font-mono)",
                                                fontSize: "10px",
                                                letterSpacing: "0.08em",
                                                backgroundColor: "rgba(200,168,130,0.12)",
                                                color: "var(--color-primary)",
                                                border: "1px solid var(--color-border-focus)",
                                            }}
                                        >
                                            {source.displayId}
                                        </span>
                                        <span
                                            style={{
                                                fontFamily: "var(--font-body)",
                                                fontSize: "13px",
                                                color: "var(--color-text-subtle)",
                                            }}
                                        >
                                            Source Reference
                                        </span>
                                    </div>

                                    {sourceDetails && sourceDetails[source.id] ? (
                                        <div style={{ fontFamily: "var(--font-body)", fontSize: "14px", color: "var(--color-text-muted)" }}>
                                            <p className="mb-1">{sourceDetails[source.id].title || "No title available"}</p>
                                            {sourceDetails[source.id].url && (
                                                <a
                                                    href={sourceDetails[source.id].url}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    style={{
                                                        fontFamily: "var(--font-mono)",
                                                        fontSize: "11px",
                                                        color: "var(--color-primary)",
                                                    }}
                                                    className="underline hover:text-[var(--color-primary-hover)] transition-colors"
                                                >
                                                    View Source →
                                                </a>
                                            )}
                                        </div>
                                    ) : (
                                        <div style={{ fontFamily: "var(--font-body)", fontSize: "14px", color: "var(--color-text-meta)" }}>
                                            <p>Source details not available</p>
                                            <p style={{ fontFamily: "var(--font-mono)", fontSize: "11px", marginTop: "4px" }}>
                                                Reference: {source.displayId}
                                            </p>
                                        </div>
                                    )}
                                </div>
                            ))
                        ) : (
                            <div
                                className="text-center py-10"
                                style={{ fontFamily: "var(--font-body)", fontSize: "15px", color: "var(--color-text-meta)" }}
                            >
                                No sources available
                            </div>
                        )}
                    </div>
                </motion.div>
            </motion.div>
        </AnimatePresence>
    )
}

export default SourceDetailsModal
