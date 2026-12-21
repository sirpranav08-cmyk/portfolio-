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
  const [status, setStatus] = useState<"idle" | "error" | "sent">("idle");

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
    setStatus("sent");
  };

  const handleMailtoFallback = () => {
    if (!message.trim()) {
      setStatus("error");
      return;
    }
    const { mailtoUrl } = buildComposedLinks();
    window.location.href = mailtoUrl;
    setStatus("sent");
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(recipient);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // Fallback ignored if clipboard blocked
    }
  };

  return (
    <div className="relative mx-auto mt-12 w-full max-w-lg border border-[#C9A66B]/30 bg-[#211713]/85 p-6 text-left shadow-[0_24px_70px_rgba(10,6,4,0.65)] backdrop-blur-md sm:p-7">
      {/* Subtle architectural corner marks */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -left-px -top-px h-4 w-4 border-l border-t border-[#E8D5B5]/70"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-px -right-px h-4 w-4 border-b border-r border-[#E8D5B5]/70"
      />

      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#C9A66B]/18 pb-4">
        <div className="flex items-center gap-2">
          <Mail className="h-3.5 w-3.5 text-[#BF6035]" />
          <span className="font-display text-[10px] tracking-[0.26em] text-[#C9A66B] uppercase">
            Direct Dispatch
          </span>
        </div>

        <button
          type="button"
          onClick={handleCopyEmail}
          aria-label={`Copy ${recipient}`}
          className="inline-flex items-center gap-1.5 font-display text-[10px] tracking-[0.14em] text-[#A99A8B] transition-colors hover:text-[#E8D5B5]"
        >
          <span>{recipient}</span>
          {copied ? (
            <Check className="h-3 w-3 text-[#E8D5B5]" />
          ) : (
            <Copy className="h-3 w-3 text-[#C9A66B]" />
          )}
        </button>
      </div>

      <form onSubmit={handleSubmit} className="mt-5 space-y-3.5" noValidate>
        <div className="grid gap-3.5 sm:grid-cols-2">
          <div>
            <label
              htmlFor="contact-name"
              className="block font-display text-[9px] tracking-[0.24em] text-[#A99A8B] uppercase"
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
              placeholder="Alex Mercer"
              className="mt-1.5 w-full border border-[#C9A66B]/25 bg-[#3B2922]/35 px-3 py-2 font-sans text-xs text-[#F5EFE5] placeholder:text-[#A99A8B]/45 focus:border-[#E8D5B5] focus:outline-none"
            />
          </div>

          <div>
            <label
              htmlFor="contact-email"
              className="block font-display text-[9px] tracking-[0.24em] text-[#A99A8B] uppercase"
            >
              Your Email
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
              className="mt-1.5 w-full border border-[#C9A66B]/25 bg-[#3B2922]/35 px-3 py-2 font-sans text-xs text-[#F5EFE5] placeholder:text-[#A99A8B]/45 focus:border-[#E8D5B5] focus:outline-none"
            />
          </div>
        </div>

        <div>
          <label
            htmlFor="contact-message"
            className="block font-display text-[9px] tracking-[0.24em] text-[#A99A8B] uppercase"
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
            placeholder="Share a brief note about your project or collaboration..."
            className="mt-1.5 w-full resize-none border border-[#C9A66B]/25 bg-[#3B2922]/35 px-3 py-2 font-sans text-xs leading-relaxed text-[#F5EFE5] placeholder:text-[#A99A8B]/45 focus:border-[#E8D5B5] focus:outline-none"
          />
        </div>

        <AnimatePresence mode="wait">
          {status === "error" && (
            <motion.p
              key="err"
              initial={reducedMotion ? false : { opacity: 0, y: -4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="font-display text-[10px] tracking-[0.16em] text-[#BF6035]"
            >
              Please enter a short message before sending.
            </motion.p>
          )}
          {status === "sent" && (
            <motion.p
              key="sent"
              initial={reducedMotion ? false : { opacity: 0, y: -4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="font-display text-[10px] tracking-[0.14em] text-[#E8D5B5]"
            >
              Compose window opened for {recipient}. Hit Send in Gmail to deliver.
            </motion.p>
          )}
        </AnimatePresence>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
          <MagneticElement disabled={reducedMotion || isTouch} strength={0.2}>
            <button
              type="submit"
              data-cursor="SEND"
              className="inline-flex items-center gap-2 border border-[#C9A66B] bg-[#3B2922]/85 px-5 py-2.5 font-display text-[10px] tracking-[0.22em] text-[#E8D5B5] uppercase transition-colors hover:bg-[#C9A66B] hover:text-[#211713] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E8D5B5]"
            >
              <Send className="h-3 w-3" />
              Send to Gmail
            </button>
          </MagneticElement>

          <button
            type="button"
            onClick={handleMailtoFallback}
            className="font-display text-[10px] tracking-[0.18em] text-[#A99A8B] uppercase underline decoration-[#C9A66B]/40 underline-offset-4 transition-colors hover:text-[#E8D5B5]"
          >
            Open Mail App
          </button>
        </div>
      </form>
    </div>
  );
}
