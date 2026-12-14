import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowUpRight,
  BriefcaseBusiness,
  Check,
  CircleAlert,
  Code2,
  Copy,
  MapPin,
  Sparkles,
} from "lucide-react";
import "./Contact.css";

const emailAddress = "syedzaki2003@gmail.com";

const socialLinks = [
  {
    label: "LinkedIn",
    value: "linkedin.com/in/syedzakiulhassan",
    href: "https://www.linkedin.com/in/syedzakiulhassan",
    icon: BriefcaseBusiness,
  },
  {
    label: "GitHub",
    value: "github.com/SyedZaki03",
    href: "https://github.com/SyedZaki03",
    icon: Code2,
  },
];

function revealProps(reducedMotion, delay = 0, distance = 24) {
  if (reducedMotion) return { initial: false };

  return {
    initial: { opacity: 0, y: distance },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.16 },
    transition: {
      duration: 0.68,
      delay,
      ease: [0.2, 0.7, 0.25, 1],
    },
  };
}

export default function Contact() {
  const [copyState, setCopyState] = useState("idle");
  const reducedMotion = useReducedMotion();

  async function copyEmail() {
    if (!navigator.clipboard?.writeText) {
      setCopyState("unsupported");
      return;
    }

    setCopyState("copying");

    try {
      await navigator.clipboard.writeText(emailAddress);
      setCopyState("copied");
    } catch {
      setCopyState("failed");
    }
  }

  const copyMessage = {
    copied: "Email address copied to clipboard.",
    unsupported:
      "Clipboard access is unavailable. Select and copy the email address above.",
    failed: "Couldn't copy automatically. Select and copy the email address above.",
  }[copyState];

  const CopyIcon = copyState === "copied" ? Check : Copy;

  return (
    <section className="contact-cinematic section-container" id="contact">
      <motion.header
        className="contact-cinematic-heading"
        {...revealProps(reducedMotion)}
      >
        <div className="contact-cinematic-heading-copy">
          <span className="contact-cinematic-eyebrow">
            <span aria-hidden="true" />
            CONTACT / 07
            <i aria-hidden="true" />
            OPEN CHANNEL
          </span>
          <h2>
            Let&apos;s build
            <br />
            <span>something exceptional.</span>
          </h2>
        </div>
        <p>
          Open to conversations with recruiters, developers, and potential
          collaborators. Reach out about opportunities, projects, or ideas.
        </p>
      </motion.header>

      <div className="contact-cinematic-layout">
        <motion.div
          className="contact-email-panel"
          {...revealProps(reducedMotion, 0.08, 26)}
          whileHover={reducedMotion ? undefined : { y: -3 }}
        >
          <div className="contact-panel-topline">
            <span>
              <Sparkles size={14} aria-hidden="true" />
              DIRECT CONTACT
            </span>
            <span>01 — 01</span>
          </div>

          <div className="contact-email-content">
            <span className="contact-email-label">EMAIL / PRIMARY</span>
            <a className="contact-email-address" href={`mailto:${emailAddress}`}>
              {emailAddress}
              <ArrowUpRight size={20} aria-hidden="true" />
            </a>

            <div className="contact-email-actions">
              <button
                className="contact-copy-button"
                type="button"
                onClick={copyEmail}
                disabled={copyState === "copying"}
                aria-label="Copy email address"
              >
                {copyState === "unsupported" || copyState === "failed" ? (
                  <CircleAlert size={16} aria-hidden="true" />
                ) : (
                  <CopyIcon size={16} aria-hidden="true" />
                )}
                {copyState === "copied"
                  ? "Copied"
                  : copyState === "copying"
                    ? "Copying..."
                    : "Copy email"}
              </button>
              <span
                className={`contact-copy-status contact-copy-status-${copyState}`}
                role={
                  copyState === "unsupported" || copyState === "failed"
                    ? "alert"
                    : "status"
                }
                aria-live="polite"
                aria-atomic="true"
              >
                {copyMessage}
              </span>
            </div>
          </div>

          <div className="contact-panel-decoration" aria-hidden="true">
            <span />
            <span />
            <span />
          </div>
        </motion.div>

        <motion.aside
          className="contact-channel-list"
          aria-label="Other ways to connect"
          {...revealProps(reducedMotion, 0.16, 24)}
        >
          {socialLinks.map((link, index) => {
            const Icon = link.icon;

            return (
              <motion.a
                className="contact-channel"
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${link.label}: ${link.value} (opens in a new tab)`}
                {...revealProps(reducedMotion, index * 0.07, 16)}
                whileHover={reducedMotion ? undefined : { x: 3 }}
              >
                <span className="contact-channel-icon">
                  <Icon size={19} strokeWidth={1.7} aria-hidden="true" />
                </span>
                <span className="contact-channel-copy">
                  <span>{link.label}</span>
                  <span>{link.value}</span>
                </span>
                <ArrowUpRight
                  className="contact-channel-arrow"
                  size={17}
                  aria-hidden="true"
                />
              </motion.a>
            );
          })}

          <div className="contact-location">
            <span className="contact-channel-icon">
              <MapPin size={19} strokeWidth={1.7} aria-hidden="true" />
            </span>
            <span className="contact-channel-copy">
              <span>Location</span>
              <span>Rawalpindi, Pakistan</span>
            </span>
            <span className="contact-location-indicator" aria-hidden="true" />
          </div>
        </motion.aside>
      </div>

      <motion.div
        className="contact-signoff"
        {...revealProps(reducedMotion, 0.12, 18)}
      >
        <p>Have an opportunity or an idea?</p>
        <a href={`mailto:${emailAddress}`}>
          Start a conversation
          <ArrowUpRight size={17} aria-hidden="true" />
        </a>
      </motion.div>
    </section>
  );
}
