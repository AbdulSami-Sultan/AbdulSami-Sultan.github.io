import { useEffect, useRef, useState, type FormEvent } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Send, X } from "lucide-react";
import { profile } from "../data/site";
import { track } from "../lib/analytics";
import { sendEnquiry } from "../lib/contact";

type Status = "idle" | "sending" | "sent" | "error";

const fieldClass =
  "w-full border-b border-white/10 bg-transparent py-4 text-xl font-light transition-colors placeholder:text-neutral-600 focus:border-white focus:outline-none";

export function ContactDrawer({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  const [status, setStatus] = useState<Status>("idle");
  const started = useRef(false);
  const panelRef = useRef<HTMLDivElement>(null);
  const returnFocus = useRef<Element | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    returnFocus.current = document.activeElement;
    document.body.style.overflow = "hidden";
    const focusTimer = window.setTimeout(() => {
      const panel = panelRef.current;
      (panel?.querySelector<HTMLElement>("input[name='name']") ?? panel?.querySelector<HTMLElement>("button"))?.focus();
    }, 50);

    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") onClose();
      if (event.key !== "Tab" || !panelRef.current) return;
      const focusable = panelRef.current.querySelectorAll<HTMLElement>("button, input:not([tabindex='-1']), textarea, a[href]");
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }
    document.addEventListener("keydown", onKey);
    return () => {
      window.clearTimeout(focusTimer);
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
      (returnFocus.current as HTMLElement | null)?.focus?.();
    };
  }, [isOpen, onClose]);

  function onInput() {
    if (started.current) return;
    started.current = true;
    track("contact_form_start");
  }

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "sending") return;
    const form = event.currentTarget;
    setStatus("sending");
    try {
      await sendEnquiry(form);
      form.reset();
      setStatus("sent");
      track("contact_form_submit");
    } catch {
      setStatus("error");
    }
  }

  function close() {
    onClose();
    if (status === "sent") setStatus("idle");
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={close}
            className="fixed inset-0 z-[100] bg-neutral-950/80 backdrop-blur-md"
            aria-hidden="true"
          />
          <motion.div
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="contact-drawer-title"
            initial={{ opacity: 0, x: "100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "100%" }}
            transition={{ type: "spring", damping: 30, stiffness: 300 }}
            className="fixed inset-y-0 right-0 z-[101] w-full overflow-y-auto border-l border-white/10 bg-neutral-900 p-8 shadow-2xl md:w-[600px] md:p-12"
          >
            <button
              type="button"
              onClick={close}
              aria-label="Close the message form"
              className="absolute right-6 top-6 z-10 p-2 text-neutral-500 transition-colors hover:text-white md:right-8 md:top-8"
            >
              <X className="h-6 w-6" />
            </button>

            {status === "sent" ? (
              <div className="flex h-full flex-col items-center justify-center text-center" role="status">
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-white"
                >
                  <Send className="h-8 w-8 text-black" aria-hidden="true" />
                </motion.div>
                <h3 id="contact-drawer-title" className="mb-2 text-3xl font-medium">
                  Message sent
                </h3>
                <p className="font-light text-neutral-400">Thanks! Your message was sent.</p>
              </div>
            ) : (
              <div className="mt-12">
                <span className="mb-6 block font-mono text-xs uppercase tracking-widest text-neutral-500">Contact</span>
                <h3 id="contact-drawer-title" className="mb-2 text-4xl font-medium tracking-tighter md:text-5xl">
                  Send me
                  <br />
                  <span className="font-serif italic text-neutral-500">a message</span>
                </h3>
                <p className="mb-12 font-light text-neutral-400">
                  Have an app idea, an iOS role, or a question about my work? I’d love to hear from you.
                </p>

                <form onSubmit={onSubmit} onInput={onInput} className="space-y-12">
                  <div className="space-y-8">
                    <label className="block">
                      <span className="sr-only">Your name</span>
                      <input name="name" required maxLength={100} autoComplete="name" placeholder="Your name" className={fieldClass} />
                    </label>
                    <label className="block">
                      <span className="sr-only">Email address</span>
                      <input name="email" type="email" required maxLength={254} autoComplete="email" placeholder="Email address" className={fieldClass} />
                    </label>
                    <label className="block">
                      <span className="sr-only">Subject</span>
                      <input name="subject" required maxLength={160} placeholder="Subject" className={fieldClass} />
                    </label>
                    <label className="block">
                      <span className="sr-only">Your message</span>
                      <textarea name="message" required maxLength={4000} rows={4} placeholder="Your message" className={`${fieldClass} resize-none`} />
                    </label>
                    {/* Honeypot: people never see or fill this; the Apps Script rejects any submission that does. */}
                    <label className="absolute -left-[9999px] h-px w-px overflow-hidden" aria-hidden="true">
                      Leave this field empty
                      <input name="website" tabIndex={-1} autoComplete="off" />
                    </label>
                  </div>

                  {status === "error" && (
                    <p role="alert" className="text-sm text-red-300">
                      We couldn’t confirm delivery. Your message is still here. You can also{" "}
                      <a className="underline" href={`mailto:${profile.email}`}>
                        contact me by email
                      </a>
                      .
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={status === "sending"}
                    className="flex w-full items-center justify-center gap-2 rounded-full bg-white py-4 text-lg font-medium text-black transition-all hover:scale-[1.02] active:scale-[0.98] disabled:opacity-50"
                  >
                    {status === "sending" ? "Sending your message…" : "Send message"}
                  </button>
                </form>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
