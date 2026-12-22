"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Check, Copy, Mail, Send } from "lucide-react";
import { PORTFOLIO_LINKS } from "@/data/portfolioData";
import MagneticElement from "./MagneticElement";

export default function ContactMessageBox({
  reducedMotion,
  isTouch,
}: {
  reducedMotion: boolean;
  isTouch: boolean;
}) {
  const [name, setName] = useState("");
  const [senderEmail, setSenderEmail] = useState("");
  const [message, setMessage] = useState("");
  const [copied, setCopied] = useState(false);
  const [status, setStatus] = useState<"idle" | "error" | "opened">("idle");

  const recipient = PORTFOLIO_LINKS.email;

  const buildComposedLinks = () => {
    const cleanName = name.trim() || "Portfolio Visitor";
    const cleanSender = senderEmail.trim();
    const subject = `Portfolio Inquiry from ${cleanName}`;
    const bodyLines = [
      message.trim(),
      "",
      "---",
      `From: ${cleanName}`,
      cleanSender ? `Reply-To: ${cleanSender}` : null,
    ].filter(Boolean);
    const body = bodyLines.join("\n");

    const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
      recipient
    )}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

    const mailtoUrl = `mailto:${recipient}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;

    return { gmailUrl, mailtoUrl };
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!message.trim()) {
      setStatus("error");
      return;
    }
    const { gmailUrl } = buildComposedLinks();
    window.open(gmailUrl, "_blank", "noopener,noreferrer");
    setStatus("opened");
  };

  const handleMailtoFallback = () => {
    if (!message.trim()) {
      setStatus("error");
      return;
    }
    const { mailtoUrl } = buildComposedLinks();
    window.location.href = mailtoUrl;
    setStatus("opened");
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(recipient);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // Clipboard blocked
    }
  };

  return (
    <div className="relative mx-auto mt-10 w-full max-w-xl border border-[#2563EB]/35 bg-[#151923]/88 p-6 text-left shadow-[0_24px_70px_rgba(0,0,0,0.65)] backdrop-blur-md sm:p-8">
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -left-px -top-px h-4 w-4 border-l border-t border-[#60A5FA]"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-px -right-px h-4 w-4 border-b border-r border-[#E11D48]"
      />

      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#1C2230] pb-4">
        <div className="flex items-center gap-2">
          <Mail className="h-3.5 w-3.5 text-[#E11D48]" />
          <span className="font-display text-[10px] tracking-[0.24em] text-[#60A5FA] uppercase">
            Direct Email Composer
          </span>
        </div>

        <button
          type="button"
          onClick={handleCopyEmail}
          aria-label={`Copy ${recipient}`}
          className="inline-flex items-center gap-1.5 font-display text-[10px] tracking-[0.12em] text-[#9299A8] transition-colors hover:text-[#F1F5F9]"
        >
          <span>{recipient}</span>
          {copied ? (
            <Check className="h-3 w-3 text-[#60A5FA]" />
          ) : (
            <Copy className="h-3 w-3 text-[#60A5FA]" />
          )}
        </button>
      </div>

      <form onSubmit={handleSubmit} className="mt-5 space-y-4" noValidate>
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label
              htmlFor="contact-name"
              className="block font-display text-[9px] tracking-[0.22em] text-[#9299A8] uppercase"
            >
              Your Name
            </label>
            <input
              id="contact-name"
              type="text"
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                if (status !== "idle") setStatus("idle");
              }}
              placeholder="Your name"
              className="mt-1.5 w-full border border-[#1C2230] bg-[#08090D] px-3 py-2.5 font-sans text-xs text-[#F1F5F9] placeholder:text-[#9299A8]/45 focus:border-[#2563EB] focus:outline-none"
            />
          </div>

          <div>
            <label
              htmlFor="contact-email"
              className="block font-display text-[9px] tracking-[0.22em] text-[#9299A8] uppercase"
            >
              Your Email (Optional)
            </label>
            <input
              id="contact-email"
              type="email"
              value={senderEmail}
              onChange={(e) => {
                setSenderEmail(e.target.value);
                if (status !== "idle") setStatus("idle");
              }}
              placeholder="you@domain.com"
              className="mt-1.5 w-full border border-[#1C2230] bg-[#08090D] px-3 py-2.5 font-sans text-xs text-[#F1F5F9] placeholder:text-[#9299A8]/45 focus:border-[#2563EB] focus:outline-none"
            />
          </div>
        </div>

        <div>
          <label
            htmlFor="contact-message"
            className="block font-display text-[9px] tracking-[0.22em] text-[#9299A8] uppercase"
          >
            Message
          </label>
          <textarea
            id="contact-message"
            rows={3}
            required
            value={message}
            onChange={(e) => {
              setMessage(e.target.value);
              if (status !== "idle") setStatus("idle");
            }}
            placeholder="Share details about research, engineering collaboration, or internship opportunities..."
            className="mt-1.5 w-full resize-none border border-[#1C2230] bg-[#08090D] px-3 py-2.5 font-sans text-xs leading-relaxed text-[#F1F5F9] placeholder:text-[#9299A8]/45 focus:border-[#2563EB] focus:outline-none"
          />
        </div>

        <AnimatePresence mode="wait">
          {status === "error" && (
            <motion.p
              key="err"
              initial={reducedMotion ? false : { opacity: 0, y: -4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="font-display text-[10px] tracking-[0.14em] text-[#E11D48]"
            >
              Please enter a message before opening your email client.
            </motion.p>
          )}
          {status === "opened" && (
            <motion.p
              key="opened"
              initial={reducedMotion ? false : { opacity: 0, y: -4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="font-display text-[10px] tracking-[0.12em] text-[#60A5FA]"
            >
              Email draft opened for {recipient}. Review and send directly from your mail client.
            </motion.p>
          )}
        </AnimatePresence>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
          <MagneticElement disabled={reducedMotion || isTouch} strength={0.18}>
            <button
              type="submit"
              className="inline-flex items-center gap-2 border border-[#2563EB] bg-[#2563EB] px-5 py-2.5 font-display text-[10px] tracking-[0.2em] text-[#F1F5F9] uppercase transition-colors hover:bg-[#1D4ED8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#60A5FA]"
            >
              <Send className="h-3 w-3" />
              Compose in Gmail
            </button>
          </MagneticElement>

          <button
            type="button"
            onClick={handleMailtoFallback}
            className="font-display text-[10px] tracking-[0.16em] text-[#9299A8] uppercase underline decoration-[#2563EB]/50 underline-offset-4 transition-colors hover:text-[#60A5FA]"
          >
            Open Default Mail App
          </button>
        </div>
      </form>
    </div>
  );
}
