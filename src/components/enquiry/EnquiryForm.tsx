"use client";

import emailjs from "@emailjs/browser";
import { useRef, useState } from "react";

const ENQUIRY_SUBMITTED_KEY = "island_cabs_enquiry_submitted";

export function markEnquirySubmitted() {
  if (typeof window === "undefined") return;
  localStorage.setItem(ENQUIRY_SUBMITTED_KEY, "1");
}

export function hasEnquiryBeenSubmitted() {
  if (typeof window === "undefined") return false;
  return localStorage.getItem(ENQUIRY_SUBMITTED_KEY) === "1";
}

type EnquiryFormProps = {
  variant?: "page" | "popup";
  onSuccess?: () => void;
};

export default function EnquiryForm({
  variant = "page",
  onSuccess,
}: EnquiryFormProps) {
  const formRef = useRef<HTMLFormElement>(null);
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<"success" | "error" | null>(null);
  const [errors, setErrors] = useState({
    name: "",
    contact: "",
    message: "",
  });

  const isPopup = variant === "popup";

  const validate = () => {
    if (!formRef.current) return false;

    const form = new FormData(formRef.current);
    const name = (form.get("name") as string).trim();
    const contact = (form.get("contact") as string).trim();
    const message = (form.get("message") as string).trim();

    const newErrors = {
      name: "",
      contact: "",
      message: "",
    };

    if (name.length < 2) {
      newErrors.name = "Please enter your name.";
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const phoneRegex = /^(\+?[1-9]\d{6,14}|[6-9]\d{9})$/;

    if (!emailRegex.test(contact) && !phoneRegex.test(contact)) {
      newErrors.contact = "Enter a valid phone number or email.";
    }

    if (message.length < 5) {
      newErrors.message = "Please share a short message.";
    }

    setErrors(newErrors);
    return !newErrors.name && !newErrors.contact && !newErrors.message;
  };

  const sendEnquiry = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formRef.current) return;
    if (!validate()) return;

    setLoading(true);
    setStatus(null);

    try {
      await emailjs.sendForm(
        process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID!,
        process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID!,
        formRef.current,
        process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY!,
      );

      formRef.current.reset();
      setStatus("success");
      markEnquirySubmitted();
      onSuccess?.();
    } catch (error) {
      console.error(error);
      setStatus("error");
    }

    setLoading(false);
  };

  return (
    <form
      ref={formRef}
      onSubmit={sendEnquiry}
      className={isPopup ? "space-y-4" : "space-y-6"}
    >
      <div className={isPopup ? "space-y-4" : "grid md:grid-cols-2 gap-6"}>
        <div>
          <input
            type="text"
            name="name"
            placeholder="Your Name"
            required
            className="w-full bg-[var(--bg)] border border-transparent focus:border-[var(--primary)] rounded-xl px-4 py-3 outline-none transition"
          />
          {errors.name && (
            <p className="text-red-500 text-xs mt-1">{errors.name}</p>
          )}
        </div>

        <div>
          <input
            type="text"
            name="contact"
            placeholder="Phone or Email"
            required
            className="w-full bg-[var(--bg)] border border-transparent focus:border-[var(--primary)] rounded-xl px-4 py-3 outline-none transition"
          />
          {errors.contact && (
            <p className="text-red-500 text-xs mt-1">{errors.contact}</p>
          )}
        </div>
      </div>

      <div>
        <textarea
          rows={isPopup ? 3 : 4}
          name="message"
          placeholder="Where do you need a cab? Any travel details…"
          required
          className="w-full bg-[var(--bg)] border border-transparent focus:border-[var(--primary)] rounded-xl px-4 py-3 outline-none transition resize-none"
        />
        {errors.message && (
          <p className="text-red-500 text-xs mt-1">{errors.message}</p>
        )}
      </div>

      <button
        type="submit"
        disabled={loading}
        className="w-full rounded-full p-3 primary border-2 border-[var(--primary)] text-white hover:bg-[var(--secondary)] hover:border-[var(--secondary)] transition flex items-center justify-center gap-3"
      >
        {loading ? (
          <>
            <span className="animate-spin h-4 w-4 border-2 border-white border-t-transparent rounded-full" />
            <span className="text-sm">Sending…</span>
          </>
        ) : (
          "Send Enquiry"
        )}
      </button>

      {status === "success" && (
        <p className="text-green-600 text-center text-sm">
          Thanks! We&apos;ve received your enquiry and will get back to you soon.
        </p>
      )}

      {status === "error" && (
        <p className="text-red-600 text-center text-sm">
          Something went wrong. Please try again or call us directly.
        </p>
      )}
    </form>
  );
}
