"use client";

import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import EnquiryForm, { hasEnquiryBeenSubmitted } from "./EnquiryForm";

const FIRST_DELAY_MS = 0;
const REPEAT_DELAY_MS = 15000;

export default function EnquiryPopup() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const pathnameRef = useRef(pathname);
  const startedRef = useRef(false);
  const openRef = useRef(false);

  useEffect(() => {
    pathnameRef.current = pathname;
  }, [pathname]);

  useEffect(() => {
    openRef.current = open;
  }, [open]);

  const clearTimer = () => {
    if (timerRef.current) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  };

  const scheduleOpen = (delay: number) => {
    clearTimer();
    if (hasEnquiryBeenSubmitted()) return;

    timerRef.current = setTimeout(() => {
      timerRef.current = null;
      if (hasEnquiryBeenSubmitted()) return;
      if (pathnameRef.current === "/enquiry-form") return;
      setOpen(true);
    }, delay);
  };

  useEffect(() => {
    if (hasEnquiryBeenSubmitted()) {
      clearTimer();
      setOpen(false);
      return;
    }

    if (pathname === "/enquiry-form") {
      clearTimer();
      setOpen(false);
      return;
    }

    if (!startedRef.current) {
      startedRef.current = true;
      scheduleOpen(FIRST_DELAY_MS);
      return;
    }

    // Left the enquiry page with no open dialog and no pending timer
    if (!openRef.current && !timerRef.current) {
      scheduleOpen(REPEAT_DELAY_MS);
    }
  }, [pathname]);

  useEffect(() => () => clearTimer(), []);

  const handleClose = () => {
    setOpen(false);
    if (!hasEnquiryBeenSubmitted()) {
      scheduleOpen(REPEAT_DELAY_MS);
    }
  };

  const handleSuccess = () => {
    setOpen(false);
    clearTimer();
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[100] flex items-center justify-center p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
        >
          <button
            type="button"
            aria-label="Close enquiry popup backdrop"
            className="absolute inset-0 bg-black/50"
            onClick={handleClose}
          />

          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="enquiry-popup-title"
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.96 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            className="relative w-full max-w-md bg-white rounded-2xl shadow-2xl p-6 md:p-8"
          >
            <button
              type="button"
              onClick={handleClose}
              aria-label="Close enquiry form"
              className="absolute top-4 right-4 p-1.5 rounded-full text-[var(--text)]/60 hover:text-[var(--text)] hover:bg-[var(--bg)] transition"
            >
              <X size={18} />
            </button>

            <p className="text-[var(--accent)] font-semibold uppercase text-xs tracking-wider">
              Quick Enquiry
            </p>

            <h2
              id="enquiry-popup-title"
              className="mt-2 text-2xl font-bold text-[var(--text)] font-heading"
            >
              Need a cab in Rameshwaram?
            </h2>

            <p className="mt-2 text-sm text-[var(--text)]/70">
              Leave your details and we&apos;ll get back to you shortly.
            </p>

            <div className="mt-6">
              <EnquiryForm variant="popup" onSuccess={handleSuccess} />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
