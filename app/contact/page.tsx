"use client";

import React, { useState } from "react";
import { Send } from "lucide-react";
import { useToast } from "@/src/components/hooks/use-toast";
import {
  Toast,
  ToastDescription,
  ToastProvider,
  ToastTitle,
  ToastViewport,
} from "@/src/components/lightswind/toast";

const SUBJECT_OPTIONS = [
  "Connect with me",
  "Full Stack",
  "Photo/Video",
  "Sanskriti",
] as const;

export default function ContactPage() {
  const { toast, toasts, dismiss } = useToast();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState<string>(SUBJECT_OPTIONS[0]);
  const [message, setMessage] = useState("");

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    // Hook your email service here using { name, email, subject, message }
    toast({
      title: "Message sent!",
      description: "Thanks for reaching out — I'll reply soon.",
      variant: "success",
      duration: 4000,
    });

    setName("");
    setEmail("");
    setSubject(SUBJECT_OPTIONS[0]);
    setMessage("");
  };

  return (
    <ToastProvider>
      <div className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-[#2b282e] px-5 py-10 pb-24 text-[#edeaf2] md:py-12 md:pr-24">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 left-1/2 h-[480px] w-[480px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(107,88,123,0.22)_0%,transparent_70%)] blur-2xl"
        />

        <div className="relative z-10 w-full max-w-2xl space-y-8">
          <div className="space-y-2">
            <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
              GET IN{" "}
              <span className="text-[#6b587b] drop-shadow-[0_2px_20px_rgba(107,88,123,0.4)]">
                TOUCH
              </span>
            </h1>
            <p className="text-xs sm:text-sm text-[#a59daf]">
              Have a project, idea, or collaboration in mind? Drop a note.
            </p>
          </div>

          <div className="rounded-2xl border border-[#6b587b]/35 bg-[#221f25]/85 p-6 shadow-2xl shadow-black/45 backdrop-blur-xl sm:p-8">
            <form onSubmit={handleSubmit} className="space-y-7">
              <div className="grid grid-cols-1 gap-7 sm:grid-cols-2">
                <div className="relative">
                  <input
                    type="text"
                    id="name"
                    required
                    autoComplete="name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Name"
                    className="peer w-full border-b border-[#6b587b]/40 bg-transparent py-2 text-base text-[#edeaf2] placeholder-transparent transition-colors focus:border-[#f2c14e] focus:outline-none"
                  />
                  <label
                    htmlFor="name"
                    className="absolute left-0 -top-3.5 text-xs text-[#a59daf] transition-all peer-placeholder-shown:top-2 peer-placeholder-shown:text-sm peer-placeholder-shown:text-[#7b6f8a] peer-focus:-top-3.5 peer-focus:text-xs peer-focus:text-[#f2c14e]"
                  >
                    Name
                  </label>
                </div>

                <div className="relative">
                  <input
                    type="email"
                    id="email"
                    required
                    autoComplete="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Email"
                    className="peer w-full border-b border-[#6b587b]/40 bg-transparent py-2 text-base text-[#edeaf2] placeholder-transparent transition-colors focus:border-[#f2c14e] focus:outline-none"
                  />
                  <label
                    htmlFor="email"
                    className="absolute left-0 -top-3.5 text-xs text-[#a59daf] transition-all peer-placeholder-shown:top-2 peer-placeholder-shown:text-sm peer-placeholder-shown:text-[#7b6f8a] peer-focus:-top-3.5 peer-focus:text-xs peer-focus:text-[#f2c14e]"
                  >
                    Email
                  </label>
                </div>
              </div>

              <div className="space-y-3 pt-1">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#a59daf]">
                  Subject
                </p>
                <div className="grid grid-cols-2 gap-x-4 gap-y-2.5 sm:flex sm:flex-wrap sm:gap-5">
                  {SUBJECT_OPTIONS.map((option) => (
                    <label
                      key={option}
                      className="flex cursor-pointer items-center gap-2 text-xs sm:text-sm text-[#a59daf] transition-colors hover:text-[#edeaf2]"
                    >
                      <input
                        type="radio"
                        name="subject"
                        value={option}
                        checked={subject === option}
                        onChange={() => setSubject(option)}
                        className="h-3.5 w-3.5 cursor-pointer accent-[#f2c14e]"
                      />
                      <span
                        className={
                          subject === option ? "text-[#edeaf2]" : undefined
                        }
                      >
                        {option}
                      </span>
                    </label>
                  ))}
                </div>
              </div>

              <div className="relative pt-2">
                <textarea
                  id="message"
                  required
                  rows={3}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Message"
                  className="peer w-full resize-none border-b border-[#6b587b]/40 bg-transparent py-2 text-base text-[#edeaf2] placeholder-transparent transition-colors focus:border-[#f2c14e] focus:outline-none"
                />
                <label
                  htmlFor="message"
                  className="absolute left-0 -top-2 text-xs text-[#a59daf] transition-all peer-placeholder-shown:top-4 peer-placeholder-shown:text-sm peer-placeholder-shown:text-[#7b6f8a] peer-focus:-top-2 peer-focus:text-xs peer-focus:text-[#f2c14e]"
                >
                  Message
                </label>
              </div>

              <div className="flex justify-end pt-1">
                <button
                  type="submit"
                  className="inline-flex w-full sm:w-auto cursor-pointer items-center justify-center gap-2 rounded-lg bg-[#6b587b] px-7 py-2.5 text-sm font-medium text-[#edeaf2] shadow-lg shadow-[#6b587b]/25 transition hover:bg-[#7d6890]"
                >
                  <span>Send Message</span>
                  <Send className="h-4 w-4" />
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>

      <ToastViewport>
        {toasts.map(({ id, title, description, variant, duration, open }) =>
          open ? (
            <Toast
              key={id}
              variant={variant}
              duration={duration}
              onClose={() => dismiss(id)}
              className="rounded-xl border-[#6b587b]/60 bg-[#221f25]/95 text-[#edeaf2] backdrop-blur-xl shadow-2xl shadow-black/50"
            >
              <div>
                {title && (
                  <ToastTitle className="text-[#f2c14e]">{title}</ToastTitle>
                )}
                {description && (
                  <ToastDescription className="text-[#c7b8d6]">
                    {description}
                  </ToastDescription>
                )}
              </div>
            </Toast>
          ) : null
        )}
      </ToastViewport>
    </ToastProvider>
  );
}
