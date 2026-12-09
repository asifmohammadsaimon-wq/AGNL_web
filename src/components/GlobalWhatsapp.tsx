"use client";

import { motion } from "framer-motion";
import Image from "next/image";

// Build WhatsApp URL
export function whHref(phone: string, message?: string) {
    const cleaned = phone.replace(/[^\d+]/g, "");
    const base = `https://wa.me/${cleaned.startsWith("+") ? cleaned.slice(1) : cleaned
        }`;
    if (!message) return base;
    return `${base}?text=${encodeURIComponent(message)}`;
}

export function GlobalWhatsAppIcon({
    phone,
    text = "Hello!",
    className = "",
}: {
    phone: string;
    text?: string;
    className?: string;
}) {
    const href = whHref(phone, text);

    return (
        <motion.a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Chat on WhatsApp"
            className={`fixed bottom-6 right-6 z-50 rounded-full flex items-center justify-center ${className}`}
            // ⚡ FRAMER GLOW + BLINK EFFECT
            animate={{
                boxShadow: [
                    "0 0 0px rgba(37,211,102,0.0)",
                    "0 0 20px rgba(37,211,102,0.7)",
                    "0 0 4px rgba(37,211,102,0.3)",
                ],
                scale: [1, 1.12, 1],
            }}
            transition={{
                duration: 1.6,
                repeat: Infinity,
                ease: "easeInOut",
            }}
            style={{
                width: 60,
                height: 60,
                backgroundColor: "#25D366",
            }}
            whileHover={{ scale: 1.15 }}
        >
            <Image src="/whatsapp.svg" alt="WhatsApp" width={35} height={35} />
        </motion.a>
    );
}
