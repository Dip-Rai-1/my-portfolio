import { useState } from "react";
import { contact } from "../data/contact";
import Reveal from "./Reveal";

const endpoint = contact.web3formsKey
  ? "https://api.web3forms.com/submit"
  : contact.formspreeId
    ? `https://formspree.io/f/${contact.formspreeId}`
    : null;

const emailOk = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);

const buildLinks = (form) => {
  const subject = `Portfolio enquiry from ${form.name}`;
  const body = `${form.message}\n\n— ${form.name} (${form.email})`;
  const q = (v) => encodeURIComponent(v);
  return {
    subject,
    body,
    mailto: `mailto:${contact.email}?subject=${q(subject)}&body=${q(body)}`,
    gmail: `https://mail.google.com/mail/?view=cm&fs=1&to=${q(contact.email)}&su=${q(subject)}&body=${q(body)}`,
  };
};

const inputClass =
  "w-full bg-bg-primary border border-border-accent rounded-md px-3 py-2 text-sm text-text-primary placeholder:text-text-secondary/60 focus:border-accent-light focus:outline-none transition-colors";

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
    website: "",
  });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle"); // idle | sending | sent | error
  const [copied, setCopied] = useState(false);
  const [msgCopied, setMsgCopied] = useState(false);

  const set = (field) => (e) => {
    setForm({ ...form, [field]: e.target.value });
    if (errors[field]) setErrors({ ...errors, [field]: undefined });
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(contact.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.prompt("Copy my email:", contact.email);
    }
  };

  const copyMessage = async () => {
    const { subject, body } = buildLinks(form);
    const text = `To: ${contact.email}\nSubject: ${subject}\n\n${body}`;
    try {
      await navigator.clipboard.writeText(text);
      setMsgCopied(true);
      setTimeout(() => setMsgCopied(false), 2000);
    } catch {
      window.prompt("Copy your message:", text);
    }
  };

  const validate = () => {
    const e = {};
    if (form.name.trim().length < 2) e.name = "Please enter your name.";
    if (!emailOk(form.email.trim())) e.email = "Please enter a valid email.";
    if (form.message.trim().length < 10)
      e.message = "Message should be at least 10 characters.";
    return e;
  };

  const submit = async (ev) => {
    ev.preventDefault();
    if (form.website) return; // honeypot: bots fill this, people can't see it
    const e = validate();
    setErrors(e);
    if (Object.keys(e).length) return;

    if (!endpoint) {
      // No form service configured: hand off to the visitor's email.
      window.location.href = buildLinks(form).mailto;
      setStatus("sent");
      return;
    }

    setStatus("sending");
    try {
      const payload = {
        name: form.name,
        email: form.email,
        message: form.message,
      };
      if (contact.web3formsKey) {
        payload.access_key = contact.web3formsKey;
        payload.subject = `Portfolio enquiry from ${form.name}`;
      }
      const res = await fetch(endpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(payload),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || data.success === false) throw new Error("Request failed");
      setStatus("sent");
      setForm({ name: "", email: "", message: "", website: "" });
    } catch {
      setStatus("error");
    }
  };

  const links = [
    { label: "GitHub", href: contact.github, text: "Dip-Rai-1", icon: "🐙" },
    contact.linkedin && {
      label: "LinkedIn",
      href: contact.linkedin,
      text: "Connect with me",
      icon: "💼",
    },
    {
      label: "Resume",
      href: "/Dip_Resume.pdf",
      text: "Download PDF",
      icon: "📄",
    },
  ].filter(Boolean);

  return (
    <section id="contact" className="contact px-6 md:px-10 py-8">
      <div className="flex items-center gap-2">
        <p className="section-label">Say hi</p>
        <h2 className="text-2xl">Contact</h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-10">
        {/* left: info */}
        <Reveal>
          <div className="h-full bg-bg-secondary border border-border-default rounded-2xl px-6 md:px-8 py-8">
            <h3 className="text-3xl">
              Let&apos;s{" "}
              <span className="text-accent-light">work together</span>
            </h3>
            <p className="text-text-secondary mt-3">
              I&apos;m looking for junior developer roles in Sydney. Send a
              message, or reach me directly. I usually reply within a day or
              two.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-2">
              <a
                href={`mailto:${contact.email}`}
                className="text-sm text-text-accent border border-border-accent px-3 py-2 rounded-md hover:bg-bg-card transition-colors"
              >
                ✉️ {contact.email}
              </a>
              <button
                type="button"
                onClick={copyEmail}
                className="text-sm px-3 py-2 rounded-md border border-border-accent hover:bg-bg-card transition-colors cursor-pointer"
                aria-live="polite"
              >
                {copied ? "✓ Copied!" : "Copy"}
              </button>
            </div>

            <div className="mt-6 grid gap-3">
              {links.map((l) => (
                <a
                  key={l.label}
                  href={l.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-3 border border-border-default rounded-xl px-4 py-3 hover:border-accent-primary hover:bg-bg-card transition-colors"
                >
                  <span className="text-xl" aria-hidden="true">
                    {l.icon}
                  </span>
                  <span>
                    <span className="block text-sm text-text-primary">
                      {l.label}
                    </span>
                    <span className="block text-xs text-text-secondary">
                      {l.text}
                    </span>
                  </span>
                  <span className="ml-auto text-text-secondary group-hover:text-text-accent transition-colors">
                    ↗
                  </span>
                </a>
              ))}
            </div>
          </div>
        </Reveal>

        {/* right: form */}
        <Reveal delay={100}>
          <form
            onSubmit={submit}
            noValidate
            className="h-full bg-bg-secondary border border-border-default rounded-2xl px-6 md:px-8 py-8 space-y-4"
          >
            <h3 className="text-lg">Send me a message</h3>

            {status === "sent" ? (
              <div
                className="rounded-xl border border-green/50 bg-green/10 px-4 py-6 text-center"
                role="status"
              >
                <p className="text-2xl">🎉</p>
                {endpoint ? (
                  <p className="mt-2 text-text-primary">
                    Thanks, your message was sent!
                  </p>
                ) : (
                  <>
                    <p className="mt-2 text-text-primary">
                      Almost there! Pick how you&apos;d like to send it:
                    </p>
                    <div className="mt-4 flex flex-wrap justify-center gap-2">
                      <a
                        className="btn-primary text-sm"
                        href={buildLinks(form).mailto}
                      >
                        Open email app
                      </a>
                      <a
                        className="btn-outline text-sm"
                        href={buildLinks(form).gmail}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Open Gmail ↗
                      </a>
                      <button
                        type="button"
                        onClick={copyMessage}
                        className="btn-outline text-sm cursor-pointer"
                      >
                        {msgCopied ? "✓ Copied!" : "Copy message"}
                      </button>
                    </div>
                    <p className="mt-3 text-xs text-text-secondary">
                      Copied messages can be pasted into any email to{" "}
                      {contact.email}.
                    </p>
                  </>
                )}
                <button
                  type="button"
                  onClick={() => setStatus("idle")}
                  className="mt-4 text-sm text-text-accent underline cursor-pointer"
                >
                  Edit message
                </button>
              </div>
            ) : (
              <>
                {[
                  { id: "name", label: "Name", type: "text", ph: "Your name" },
                  {
                    id: "email",
                    label: "Email",
                    type: "email",
                    ph: "you@company.com",
                  },
                ].map((f) => (
                  <div key={f.id}>
                    <label
                      htmlFor={f.id}
                      className="block text-xs text-text-secondary mb-1"
                    >
                      {f.label}
                    </label>
                    <input
                      id={f.id}
                      type={f.type}
                      value={form[f.id]}
                      onChange={set(f.id)}
                      placeholder={f.ph}
                      className={inputClass}
                      aria-invalid={!!errors[f.id]}
                    />
                    {errors[f.id] && (
                      <p className="text-xs text-red mt-1">{errors[f.id]}</p>
                    )}
                  </div>
                ))}

                <div>
                  <label
                    htmlFor="message"
                    className="block text-xs text-text-secondary mb-1"
                  >
                    Message
                  </label>
                  <textarea
                    id="message"
                    rows={5}
                    maxLength={1000}
                    value={form.message}
                    onChange={set("message")}
                    placeholder="Tell me about the role or project..."
                    className={inputClass}
                    aria-invalid={!!errors.message}
                  />
                  <div className="flex justify-between mt-1">
                    <p className="text-xs text-red">{errors.message}</p>
                    <p className="text-xs text-text-secondary">
                      {form.message.length}/1000
                    </p>
                  </div>
                </div>

                {/* honeypot */}
                <input
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={form.website}
                  onChange={set("website")}
                  className="hidden"
                  aria-hidden="true"
                />

                {status === "error" && (
                  <p className="text-sm text-red" role="alert">
                    Something went wrong. Please try again or email me directly.
                  </p>
                )}

                <button
                  type="submit"
                  disabled={status === "sending"}
                  className="btn-primary w-full cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  {status === "sending" ? "Sending..." : "Send message"}
                </button>
              </>
            )}
          </form>
        </Reveal>
      </div>
    </section>
  );
}
