"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Send, Loader2, Check } from "lucide-react";
import FloatingInput from "@/components/ui/FloatingInput";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

interface Errors {
  name?: string;
  email?: string;
  message?: string;
}

export default function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");

  function validate() {
    const e: Errors = {};
    if (!name.trim()) e.name = "Please tell us your name.";
    if (!EMAIL_RE.test(email)) e.email = "Enter a valid email.";
    if (message.trim().length < 10) e.message = "A little more detail, please.";
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  async function submit(ev: React.FormEvent) {
    ev.preventDefault();
    if (!validate()) return;
    setStatus("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, message }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error ?? "Failed to send.");
      setStatus("sent");
      setName("");
      setEmail("");
      setMessage("");
    } catch (err) {
      setErrors({ message: err instanceof Error ? err.message : "Error" });
      setStatus("idle");
    }
  }

  return (
    <form onSubmit={submit} className="glass mx-auto mt-12 max-w-xl rounded-3xl p-6 sm:p-8">
      <div className="flex flex-col gap-4">
        <FloatingInput
          label="Your name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          error={errors.name}
        />
        <FloatingInput
          label="Email address"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          error={errors.email}
        />
        <FloatingInput
          as="textarea"
          label="Tell us about your project"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          error={errors.message}
        />

        <motion.button
          type="submit"
          disabled={status !== "idle"}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="btn-glossy group mt-2 inline-flex items-center justify-center gap-2 !rounded-2xl px-6 py-3.5 text-sm font-semibold text-white disabled:opacity-70"
        >
          {status === "sending" ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" /> Sending…
            </>
          ) : status === "sent" ? (
            <>
              <Check className="h-4 w-4" /> Message sent
            </>
          ) : (
            <>
              Send message
              <Send className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </>
          )}
        </motion.button>
      </div>
    </form>
  );
}
