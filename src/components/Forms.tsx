"use client";

import { useState } from "react";
import { useForm } from "@/components/useForm";

const field =
  "mt-2 w-full border border-rule bg-white px-4 py-3 text-ink outline-none transition-colors focus:border-gold";
const label = "carved block text-[0.56rem] text-muted";
const button =
  "carved w-full bg-stone px-8 py-4 text-[0.65rem] text-paper transition-colors hover:bg-maroon disabled:opacity-50 sm:w-auto";

function Sent({ children }: { children: React.ReactNode }) {
  return (
    <div className="border-l-2 border-gold bg-white px-6 py-8">
      <p className="display text-2xl text-ink">Thank you.</p>
      <p className="mt-3 text-muted">{children}</p>
    </div>
  );
}

export function PrayerForm() {
  const { submit, status, error } = useForm("prayer");
  const [wantsCall, setWantsCall] = useState(false);

  if (status === "sent")
    return <Sent>We have your request, and we will be praying. Nothing you wrote leaves this church.</Sent>;

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        const f = new FormData(e.currentTarget);
        submit(Object.fromEntries(f.entries()));
      }}
      className="space-y-5"
    >
      <div>
        <label className={label} htmlFor="p-request">
          What can we pray about?
        </label>
        <textarea id="p-request" name="request" rows={5} required className={field} />
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label className={label} htmlFor="p-name">
            Your name (optional)
          </label>
          <input id="p-name" name="name" className={field} autoComplete="name" />
        </div>
        <div>
          <label className={label} htmlFor="p-contact">
            Phone or email (optional)
          </label>
          <input id="p-contact" name="contact" className={field} />
        </div>
      </div>
      <label className="flex items-start gap-3 text-sm text-muted">
        <input type="checkbox" name="confidential" className="mt-1 accent-[var(--maroon)]" />
        Please keep this between me and the pastor.
      </label>
      <label className="flex items-start gap-3 text-sm text-muted">
        <input
          type="checkbox"
          name="wantsCall"
          checked={wantsCall}
          onChange={(e) => setWantsCall(e.target.checked)}
          className="mt-1 accent-[var(--maroon)]"
        />
        I would like someone to call me.
      </label>
      <input type="text" name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />
      {error && <p className="text-sm text-maroon">{error}</p>}
      <button type="submit" disabled={status === "sending"} className={button}>
        {status === "sending" ? "Sending…" : "Send this request"}
      </button>
    </form>
  );
}

export function ContactForm() {
  const { submit, status, error } = useForm("contact");

  if (status === "sent")
    return <Sent>Your message is through. Pastor Matt will get back to you as soon as he can.</Sent>;

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        const f = new FormData(e.currentTarget);
        submit(Object.fromEntries(f.entries()));
      }}
      className="space-y-5"
    >
      <div>
        <label className={label} htmlFor="c-name">
          Your name
        </label>
        <input id="c-name" name="name" required className={field} autoComplete="name" />
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label className={label} htmlFor="c-email">
            Email
          </label>
          <input id="c-email" name="email" type="email" className={field} autoComplete="email" />
        </div>
        <div>
          <label className={label} htmlFor="c-phone">
            Phone
          </label>
          <input id="c-phone" name="phone" type="tel" className={field} autoComplete="tel" />
        </div>
      </div>
      <div>
        <label className={label} htmlFor="c-topic">
          What is this about?
        </label>
        <select id="c-topic" name="topic" className={field} defaultValue="">
          <option value="">Choose one…</option>
          <option>I’d like to visit</option>
          <option>A question about the Gospel</option>
          <option>Baptism or church membership</option>
          <option>Sunday School or children</option>
          <option>Men’s Ministry</option>
          <option>Giving</option>
          <option>Something else</option>
        </select>
      </div>
      <div>
        <label className={label} htmlFor="c-message">
          Message
        </label>
        <textarea id="c-message" name="message" rows={5} required className={field} />
      </div>
      <input type="text" name="company" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />
      {error && <p className="text-sm text-maroon">{error}</p>}
      <button type="submit" disabled={status === "sending"} className={button}>
        {status === "sending" ? "Sending…" : "Send message"}
      </button>
    </form>
  );
}

export function VisitForm() {
  const { submit, status, error } = useForm("visit");

  if (status === "sent")
    return (
      <Sent>
        Your visit is planned. Pastor Matt and the LivingStone family look forward to welcoming you.
      </Sent>
    );

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        const f = new FormData(e.currentTarget);
        submit(Object.fromEntries(f.entries()));
      }}
      className="space-y-5"
    >
      <div>
        <label className={label} htmlFor="v-name">
          Your name
        </label>
        <input id="v-name" name="name" required className={field} autoComplete="name" />
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label className={label} htmlFor="v-email">
            Email
          </label>
          <input id="v-email" name="email" type="email" className={field} autoComplete="email" />
        </div>
        <div>
          <label className={label} htmlFor="v-phone">
            Phone
          </label>
          <input id="v-phone" name="phone" type="tel" className={field} autoComplete="tel" />
        </div>
      </div>
      <p className="-mt-2 text-sm text-muted">Please leave at least one way for us to reach you.</p>
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label className={label} htmlFor="v-service">
            Which gathering?
          </label>
          <select id="v-service" name="service" required className={field} defaultValue="Worship Service — 10:45 AM">
            <option>Sunday School — 9:30 AM</option>
            <option>Worship Service — 10:45 AM</option>
            <option>Both Sunday gatherings</option>
            <option>I’m not sure yet</option>
          </select>
        </div>
        <div>
          <label className={label} htmlFor="v-party">
            Number coming
          </label>
          <select id="v-party" name="partySize" required className={field} defaultValue="1">
            {[1, 2, 3, 4, 5, 6, 7, 8].map((count) => (
              <option key={count} value={count}>
                {count}{count === 8 ? "+" : ""}
              </option>
            ))}
          </select>
        </div>
      </div>
      <div>
        <label className={label} htmlFor="v-children">
          Children coming? (optional)
        </label>
        <input
          id="v-children"
          name="children"
          className={field}
          placeholder="For example: two children, ages 4 and 8"
        />
      </div>
      <div>
        <label className={label} htmlFor="v-notes">
          Anything we can help with? (optional)
        </label>
        <textarea
          id="v-notes"
          name="notes"
          rows={3}
          className={field}
          placeholder="Accessibility, questions, or anything you’d like us to know"
        />
      </div>
      <input type="text" name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />
      {error && <p className="text-sm text-maroon">{error}</p>}
      <button type="submit" disabled={status === "sending"} className={button}>
        {status === "sending" ? "Sending…" : "Plan my visit"}
      </button>
    </form>
  );
}
