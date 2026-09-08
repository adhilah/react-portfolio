import { type FC, useState, type ChangeEvent, type FormEvent } from "react";
import emailjs from "@emailjs/browser";
import { motion, AnimatePresence, type Variants } from "framer-motion";

interface FormData {
  name: string;
  email: string;
  message: string;
}

interface InfoItem {
  label: string;
  value: string;
  href: string | null;
}

const infoItems: InfoItem[] = [
  { label: "Location", value: "Abu Dhabi, UAE", href: null },
  { label: "Email", value: "athilauv@gmail.com", href: "mailto:athilauv@gmail.com" },
  { label: "Education", value: "BCA — Kannur University (2022–2025)", href: null },
  { label: "Experience", value: ".Net Developer @ Bridgeon Solutions LLP", href: null },
  { label: "Status", value: "Open to full-time opportunities", href: null },
];

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] } },
};

const viewport = { once: true, amount: 0.3 };

const Contact: FC = () => {
  const [form, setForm] = useState<FormData>({ name: "", email: "", message: "" });
  const [sent, setSent] = useState<boolean>(false);

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>): void => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    try {
      // Email to you
      await emailjs.send(
        "service_her8jxg",
        "template_nk5r5q4",
        {
          name: form.name,
          email: form.email,
          message: form.message,
        },
        "PpNlXyE8dg7NTVbkL"
      );

      // Auto reply to sender
      await emailjs.send(
        "service_her8jxg",
        "template_nk5r5q4",
        {
          name: form.name,
          email: form.email,
        },
        "PpNlXyE8dg7NTVbkL"
      );

      setSent(true);
      setForm({ name: "", email: "", message: "" });

      setTimeout(() => setSent(false), 4000);
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <section id="contact" className="contact-section">

      {/* Big heading */}
      <motion.div className="contact-hero" initial="hidden" whileInView="show" viewport={viewport} variants={fadeUp}>
        <p className="section-label">Let's work together</p>
        <h2 className="contact-big">
          Got a project<br />
          <span>in mind?</span>
        </h2>
        <p className="contact-sub">
          I'm currently open to full-time .NET, full-stack, and backend developer roles.
          Drop me a message and I'll get back to you within 24 hours.
        </p>
      </motion.div>

      <motion.div className="contact-grid" initial="hidden" whileInView="show" viewport={viewport} variants={fadeUp}>

        {/* Left — Info */}
        <div className="contact-info">
          {infoItems.map((item) => (
            <div key={item.label} className="contact-info-item">
              <label className="contact-info-label">{item.label}</label>
              {item.href ? (
                <a href={item.href} className="contact-info-value contact-info-link">
                  {item.value}
                </a>
              ) : (
                <span className="contact-info-value">{item.value}</span>
              )}
            </div>
          ))}
        </div>

        {/* Right — Form */}
        <div className="contact-form-wrapper">
          <AnimatePresence mode="wait">
            {sent ? (
              <motion.div
                key="success"
                className="contact-success"
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              >
                <span className="contact-success-icon">✓</span>
                <div>
                  <strong>Message sent!</strong>
                  <p>I'll get back to you within 24 hours.</p>
                </div>
              </motion.div>
            ) : (
              <motion.form
                key="form"
                className="contact-form"
                onSubmit={handleSubmit}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
              >
                <div className="form-row">
                  <div className="form-field-group">
                    <label className="form-label">Name</label>
                    <input
                      type="text"
                      name="name"
                      value={form.name}
                      onChange={handleChange}
                      placeholder="Your name"
                      required
                      className="form-field"
                    />
                  </div>
                  <div className="form-field-group">
                    <label className="form-label">Email</label>
                    <input
                      type="email"
                      name="email"
                      value={form.email}
                      onChange={handleChange}
                      placeholder="your@email.com"
                      required
                      className="form-field"
                    />
                  </div>
                </div>
                <div className="form-field-group">
                  <label className="form-label">Message</label>
                  <textarea
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    placeholder="Tell me about your project..."
                    required
                    rows={5}
                    className="form-field form-textarea"
                  />
                </div>
                <button type="submit" className="form-submit">
                  Send Message
                </button>
              </motion.form>
            )}
          </AnimatePresence>
        </div>

      </motion.div>

      {/* Footer strip */}
      <div className="contact-footer">
        <span>© 2026 Athila — .NET Developer</span>
        <div className="footer-links">
          <a href="https://github.com/athilauv" className="footer-link">GitHub</a>
          <a href="https://www.linkedin.com/in/athilauv/" className="footer-link footer-link--highlight">LinkedIn</a>
          <a href="/Athila_uv_DotNet_Developer_Resume.pdf" className="footer-link">Resume</a>
        </div>
      </div>

    </section>
  );
};

export default Contact;
