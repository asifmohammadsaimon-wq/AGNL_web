"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { usePathname } from "next/navigation";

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
    const pathname = usePathname();
    const staticPage =
        pathname === "/projects/ashar-alo/fish-farming" ||
        pathname === "/projects/ashar-alo/broiler-farming";
    const anchor = {
        href: whHref(phone, text),
        target: "_blank",
        rel: "noopener noreferrer",
        "aria-label": "Chat on WhatsApp",
        className: `fixed bottom-6 right-6 z-50 rounded-full flex items-center justify-center ${className}`,
        style: { width: 60, height: 60, backgroundColor: "#25D366" },
    };
    const icon = <Image src="/whatsapp.svg" alt="WhatsApp" width={35} height={35} />;

    if (staticPage) return <a {...anchor}>{icon}</a>;

    return (
        <motion.a
            {...anchor}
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
            whileHover={{ scale: 1.15 }}
        >
            {icon}
        </motion.a>
    );
}
