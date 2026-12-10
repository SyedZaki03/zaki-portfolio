import { motion } from "framer-motion";
import {
  ArrowUpRight,
  BriefcaseBusiness,
  Code2,
  Mail,
  MapPin,
  Sparkles,
} from "lucide-react";
import "./Contact.css";

const contactMethods = [
  {
    label: "Email",
    value: "syedzaki2003@gmail.com",
    note: "For opportunities and project enquiries.",
    icon: Mail,
    href: "mailto:syedzaki2003@gmail.com",
  },
  {
    label: "LinkedIn",
    value: "linkedin.com/in/syedzakiulhassan",
    note: "Connect with me professionally.",
    icon: BriefcaseBusiness,
    href: "https://www.linkedin.com/in/syedzakiulhassan",
    external: true,
  },
  {
    label: "GitHub",
    value: "github.com/SyedZaki03",
    note: "Visit my GitHub profile.",
    icon: Code2,
    href: "https://github.com/SyedZaki03",
    external: true,
  },
  {
    label: "Location",
    value: "Rawalpindi, Pakistan",
    icon: MapPin,
  },
];

function ContactCard({ contact, index }) {
  const Icon = contact.icon;
  const cardContent = (
    <>
      <div className="contact-card-top">
        <span className="contact-card-icon">
          <Icon size={21} strokeWidth={1.8} aria-hidden="true" />
        </span>
        {contact.href && (
          <ArrowUpRight
            className="contact-card-arrow"
            size={18}
            aria-hidden="true"
          />
        )}
      </div>

      <div className="contact-card-copy">
        <span className="contact-card-label">{contact.label}</span>
        <span className="contact-card-value">{contact.value}</span>
        {contact.note && (
          <span className="contact-card-note">{contact.note}</span>
        )}
      </div>
    </>
  );

  const animationProps = {
    initial: { opacity: 0, y: 22 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.2 },
    transition: { duration: 0.5, delay: index * 0.08 },
  };

  if (!contact.href) {
    return (
      <motion.div
        className="contact-card"
        {...animationProps}
      >
        {cardContent}
      </motion.div>
    );
  }

  return (
    <motion.a
      className="contact-card contact-card-link"
      href={contact.href}
      target={contact.external ? "_blank" : undefined}
      rel={contact.external ? "noopener noreferrer" : undefined}
      aria-label={`${contact.label}: ${contact.value}`}
      {...animationProps}
    >
      {cardContent}
    </motion.a>
  );
}

export default function Contact() {
  return (
    <section
      className="contact-section section-container"
      id="contact"
    >
      <motion.div
        className="section-heading contact-heading"
        initial={{ opacity: 0, y: 26 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <span className="section-label contact-eyebrow">
          <Sparkles size={14} aria-hidden="true" />
          LET&apos;S CONNECT
        </span>

        <h2>
          Let&apos;s Build <span>Something Intelligent.</span>
        </h2>

        <p>
          Recruiters, clients, and collaborators are welcome to reach out
          about opportunities, projects, or ideas.
        </p>
      </motion.div>

      <div className="contact-grid">
        {contactMethods.map((contact, index) => (
          <ContactCard
            contact={contact}
            index={index}
            key={contact.label}
          />
        ))}
      </div>

      <motion.a
        className="primary-button contact-email-button"
        href="mailto:syedzaki2003@gmail.com"
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.55, delay: 0.2 }}
      >
        Get In Touch <ArrowUpRight size={18} aria-hidden="true" />
      </motion.a>
    </section>
  );
}
