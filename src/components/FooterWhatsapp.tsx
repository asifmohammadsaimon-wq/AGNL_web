"use client";
import { MessageCircle } from "lucide-react";
import Image from "next/image";

// Helper to build WhatsApp URL
export function whHref(phone: string, message?: string) {
  const cleaned = phone.replace(/[^\d+]/g, "");
  const base = `https://wa.me/${cleaned.startsWith("+") ? cleaned.slice(1) : cleaned}`;
  if (!message) return base;
  return `${base}?text=${encodeURIComponent(message)}`;
}

// WhatsApp Icon Component
export function FooterWhatsAppIcon({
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
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`${className}`}
    >
            <Image src="/whatsapp.svg" alt="YouTube" width={35} height={35} />
    </a>
  );
}
