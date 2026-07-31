"use client";

import { useActionState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { sendContactMessage, type ContactState } from "@/app/actions";

const initialState: ContactState = {
  status: "idle",
  message: "",
};

export function Contact() {
  const [state, formAction, pending] = useActionState(
    sendContactMessage,
    initialState,
  );
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (state.status === "success") {
      formRef.current?.reset();
    }
  }, [state.status]);

  return (
    <section
      id="contact"
      className="border-t border-[var(--neutral-border)] bg-white py-16 sm:py-24"
    >
      <div className="section-shell-wide grid gap-12 lg:grid-cols-2 lg:gap-16">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <p className="label text-text-muted">Get in touch</p>
          <h2 className="mt-4 font-display text-3xl text-primary sm:text-4xl">
            Contact Us
          </h2>
          <p className="mt-5 max-w-md text-sm leading-7 text-text-muted sm:text-base">
            Questions about wholesale, private events, or our loyalty program—we
            read every message and reply within two business days.
          </p>
          <div className="mt-8 space-y-2 text-sm text-text-muted">
            <p>
              <span className="font-semibold text-primary">Email: </span>
              <a
                href="mailto:hello@brewlab.coffee"
                className="underline underline-offset-2 hover:text-primary"
              >
                hello@brewlab.coffee
              </a>
            </p>
            <p>
              <span className="font-semibold text-primary">Call: </span>
              (503) 555-0142
            </p>
          </div>
        </motion.div>

        <motion.form
          ref={formRef}
          action={formAction}
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="card border border-[var(--neutral-border)] bg-neutral p-6 sm:p-8"
        >
          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label
                className="label mb-2 block text-primary/70"
                htmlFor="name"
              >
                Name
              </label>
              <input
                className="input-ds"
                id="name"
                name="name"
                type="text"
                autoComplete="name"
                placeholder="Your name"
                required
                aria-invalid={Boolean(state.errors?.name)}
              />
              {state.errors?.name ? (
                <p className="mt-1 text-xs text-red-700">{state.errors.name[0]}</p>
              ) : null}
            </div>

            <div>
              <label
                className="label mb-2 block text-primary/70"
                htmlFor="email"
              >
                Email
              </label>
              <input
                className="input-ds"
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                placeholder="you@example.com"
                required
                aria-invalid={Boolean(state.errors?.email)}
              />
              {state.errors?.email ? (
                <p className="mt-1 text-xs text-red-700">
                  {state.errors.email[0]}
                </p>
              ) : null}
            </div>

            <div className="sm:col-span-2">
              <label
                className="label mb-2 block text-primary/70"
                htmlFor="topic"
              >
                I&apos;m interested in
              </label>
              <select
                className="input-ds cursor-pointer"
                id="topic"
                name="topic"
                defaultValue="general"
              >
                <option value="general">A general question</option>
                <option value="events">Private events</option>
                <option value="wholesale">Wholesale coffee</option>
                <option value="careers">Joining the team</option>
              </select>
            </div>

            <div className="sm:col-span-2">
              <label
                className="label mb-2 block text-primary/70"
                htmlFor="message"
              >
                Message
              </label>
              <textarea
                className="input-ds min-h-28 resize-y"
                id="message"
                name="message"
                placeholder="What's on your mind?"
                rows={4}
                required
                aria-invalid={Boolean(state.errors?.message)}
              />
              {state.errors?.message ? (
                <p className="mt-1 text-xs text-red-700">
                  {state.errors.message[0]}
                </p>
              ) : null}
            </div>
          </div>

          <div hidden>
            <label htmlFor="website">Website</label>
            <input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" />
          </div>

          <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <p
              className={`text-sm ${
                state.status === "success"
                  ? "text-tertiary"
                  : state.message
                    ? "text-red-700"
                    : "text-transparent"
              }`}
              aria-live="polite"
            >
              {state.message || " "}
            </p>
            <button
              type="submit"
              disabled={pending}
              className="btn-primary disabled:cursor-wait disabled:opacity-60"
            >
              {pending ? "Sending…" : "Send Message"}
            </button>
          </div>
        </motion.form>
      </div>
    </section>
  );
}
