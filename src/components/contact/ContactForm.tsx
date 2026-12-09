"use client";

import type React from "react";
import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import type { ContactContent } from "@/lib/contact";

interface Props {
  heading: string;
  fields: ContactContent["form"]["fields"];
  submitLabel: string;
}

const inputClassName =
  "w-full rounded-md border border-[#1A3E29]/10 bg-[#1A3E29]/[0.05] text-[#1A3E29] " +
  "placeholder:text-[#1A3E29]/50 h-11 text-base px-3 shadow-none " +
  "focus-visible:ring-2 focus-visible:ring-[#0E3B1F]/20 focus-visible:border-[#0E3B1F]/30";

const labelClassName = "block text-base text-[#1A3E29] mb-2";

export default function ContactForm({ heading, fields, submitLabel }: Props) {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    subject: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const res = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/api/contact`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(formData),
        },
      );

      if (!res.ok) {
        throw new Error("Failed to submit form");
      }

      await res.json();
      setFormData({ fullName: "", email: "", subject: "", message: "" });
    } catch (error) {
      console.error("Error submitting form:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    // ContactForm.tsx
    <div className="h-full rounded-[20px] border border-white/70 bg-white/30 p-5 backdrop-blur-2xl backdrop-saturate-150 shadow-[0_8px_32px_rgba(26,62,41,0.08),inset_0_1px_0_rgba(255,255,255,0.7)]">
      <div className="mb-4 border-b border-[#1A3E29]/10 pb-2">
        <h2 className="text-center text-2xl md:text-[28px] font-medium leading-snug text-[#1A3E29]">
          {heading}
        </h2>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid gap-4 md:grid-cols-2">
          <div>
            <label className={labelClassName}>{fields.fullName.label}</label>
            <Input
              name="fullName"
              value={formData.fullName}
              onChange={handleInputChange}
              placeholder={fields.fullName.placeholder}
              className={inputClassName}
              required
            />
          </div>
          <div>
            <label className={labelClassName}>{fields.email.label}</label>
            <Input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleInputChange}
              placeholder={fields.email.placeholder}
              className={inputClassName}
              required
            />
          </div>
        </div>

        <div>
          <label className={labelClassName}>{fields.subject.label}</label>
          <Input
            name="subject"
            value={formData.subject}
            onChange={handleInputChange}
            placeholder={fields.subject.placeholder}
            className={inputClassName}
            required
          />
        </div>

        <div>
          <label className={labelClassName}>{fields.message.label}</label>
          <Textarea
            name="message"
            value={formData.message}
            onChange={handleInputChange}
            placeholder={fields.message.placeholder}
            className={`${inputClassName} h-24 min-h-24 resize-none py-3`}
            required
          />
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="h-10 w-full rounded-md bg-[#0E3B1F] text-sm font-bold text-white transition-colors hover:bg-[#0A2E18] disabled:opacity-50"
        >
          {isSubmitting ? "Submitting..." : submitLabel}
        </button>
      </form>
    </div>
  );
}
