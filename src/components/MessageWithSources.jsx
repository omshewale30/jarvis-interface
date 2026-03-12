"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { parseSources } from "../utils/sourceParser"
import SourceDetailsModal from "./SourceDetailsModal"

const MessageWithSources = ({ message, index }) => {
    const [isModalOpen, setIsModalOpen] = useState(false)
    const { content, sources } = parseSources(message.content)
    const hasSources = sources && sources.length > 0

    return (
        <>
            <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
                className={`flex ${message.role === "user" ? "justify-end" : "justify-start"}`}
            >
                <div
                    className="max-w-[80%] px-4 py-3 rounded-2xl"
                    style={
                        message.role === "user"
                            ? {
                                backgroundColor: "var(--color-primary)",
                                color: "var(--color-bg-base)",
                                fontFamily: "var(--font-body)",
                                fontSize: "15px",
                                boxShadow: "var(--shadow-button)",
                            }
                            : {
                                background: "rgba(40,32,22,0.8)",
                                border: "1px solid var(--color-border-subtle)",
                                color: "var(--color-text-muted)",
                                fontFamily: "var(--font-body)",
                                fontSize: "15px",
                                backdropFilter: "blur(4px)",
                                WebkitBackdropFilter: "blur(4px)",
                            }
                    }
                >
                    {/* Message content */}
                    <div className="whitespace-pre-wrap leading-relaxed">{content}</div>

                    {/* Sources section */}
                    {hasSources && message.role === "model" && (
                        <div
                            className="mt-3 pt-3"
                            style={{ borderTop: "1px solid var(--color-border-subtle)" }}
                        >
                            <div className="flex flex-wrap gap-1.5">
                                {sources.map((source, sourceIndex) => (
                                    <button
                                        key={sourceIndex}
                                        onClick={() => setIsModalOpen(true)}
                                        title={`View source ${source.displayId}`}
                                        style={{
                                            fontFamily: "var(--font-mono)",
                                            fontSize: "10px",
                                            letterSpacing: "0.08em",
                                            backgroundColor: "var(--color-bg-elevated)",
                                            color: "var(--color-primary)",
                                            border: "1px solid var(--color-border-subtle)",
                                        }}
                                        className="inline-flex items-center px-2 py-1 rounded-md uppercase font-medium transition-all duration-150 hover:border-[var(--color-primary)] hover:shadow-[0_0_8px_rgba(200,168,130,0.15)]"
                                    >
                                        {source.displayId}
                                    </button>
                                ))}
                            </div>
                            <div
                                className="mt-1.5"
                                style={{
                                    fontFamily: "var(--font-mono)",
                                    fontSize: "10px",
                                    color: "var(--color-text-meta)",
                                }}
                            >
                                click to view references
                            </div>
                        </div>
                    )}
                </div>
            </motion.div>

            <SourceDetailsModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                sources={sources}
                sourceDetails={message.sourceDetails}
            />
        </>
    )
}

export default MessageWithSources
