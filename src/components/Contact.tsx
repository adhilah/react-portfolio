import { type FC, useState, type ChangeEvent, type FormEvent } from "react";
import emailjs from "@emailjs/browser";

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
  { label: "Location", value: "Kozhikode, Kerala, India", href: null },
  { label: "Email", value: "athilauv@gmail.com", href: "mailto:athilauv@gmail.com" },
  { label: "Education", value: "BCA — Kannur University (2022–2025)", href: null },
  { label: "Experience", value: ".Net Developer @ Bridgeon Solutions LLP", href: null },
  { label: "Status", value: "Open to full-time opportunities", href: null },
];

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
      <div className="contact-hero reveal">
        <p className="section-label">Let's Work Together</p>
        <h2 className="contact-big">
          GOT A PROJECT<br />
          <span>IN MIND?</span>
        </h2>
        <p className="contact-sub">
          I'm currently open to full-time frontend roles and freelance projects.
          Drop me a message and I'll get back to you within 24 hours.
        </p>
      </div>

      <div className="contact-grid reveal">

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

          {/* Social links */}
          {/* <div className="contact-socials">
            
            <a  href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="contact-social"
            >
              GitHub ↗
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="contact-social contact-social--highlight"
            >
              LinkedIn ↗
            </a>
          </div> */}
        </div>

        {/* Right — Form */}
        <div className="contact-form-wrapper">
          {sent ? (
            <div className="contact-success">
              <span className="contact-success-icon">✓</span>
              <div>
                <strong>Message sent!</strong>
                <p>I'll get back to you within 24 hours.</p>
              </div>
            </div>
          ) : (
            <form className="contact-form" onSubmit={handleSubmit}>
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
                Send Message ↗
              </button>
            </form>
          )}
        </div>

      </div>

      {/* Footer strip */}
      <div className="contact-footer reveal">
        <span>© 2026 ATHILA — .NET DEVELOPER</span>
        <div className="footer-links">
          <a href="https://github.com/adhilah" className="footer-link">GitHub</a>
          <a href="https://www.linkedin.com/in/athilauv/" className="footer-link footer-link--highlight">LinkedIn</a>
          <a href="/Athila_UV_Resume.pdf" className="footer-link">Resume</a>
        </div>
      </div>

    </section>
  );
};

export default Contact;