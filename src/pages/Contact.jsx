import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import PageHeader from "../components/PageHeader";
import Section from "../components/Section";
import Button from "../components/Button";
import headerImg from "../assets/images/header-contact.jpg";

const initialForm = {
  fullName: "",
  email: "",
  subject: "",
  message: "",
};

const contactDetails = [
  { icon: "📍", label: "Location", value: "Dhaka, Bangladesh" },
  { icon: "✉️", label: "Email", value: "hello@ysse.org (placeholder)" },
  { icon: "📞", label: "Phone", value: "+880 000-000000 (placeholder)" },
  { icon: "🕘", label: "Office Hours", value: "Mon – Fri, 9:00 AM – 5:00 PM" },
];

function validate(values) {
  const errors = {};

  if (!values.fullName.trim()) {
    errors.fullName = "Full name is required.";
  }

  if (!values.email.trim()) {
    errors.email = "Email address is required.";
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) {
    errors.email = "Please enter a valid email address.";
  }

  if (!values.subject.trim()) {
    errors.subject = "Subject is required.";
  }

  if (!values.message.trim()) {
    errors.message = "Message is required.";
  } else if (values.message.trim().length < 10) {
    errors.message = "Message should be at least 10 characters long.";
  }

  return errors;
}

const fieldBase =
  "block w-full rounded-xl border bg-white px-4 py-3 text-sm text-ink shadow-sm transition " +
  "placeholder:text-muted/60 focus:outline-none focus:ring-4";
const fieldOk = "border-line hover:border-brand-300 focus:border-brand-500 focus:ring-brand-500/15";
const fieldError = "border-red-400 bg-red-50/40 hover:border-red-500 focus:border-red-500 focus:ring-red-500/15";

// Label + input/textarea + error message, wired up for accessibility.
function FormField({ id, label, error, as = "input", ...inputProps }) {
  const Control = as;
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-sm font-semibold text-brand-900">
        {label} <span className="text-red-500" aria-hidden="true">*</span>
      </label>
      <Control
        id={id}
        name={id}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${id}-error` : undefined}
        className={`${fieldBase} ${error ? fieldError : fieldOk} ${as === "textarea" ? "resize-y" : ""}`}
        {...inputProps}
      />
      {error && (
        <p id={`${id}-error`} className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-600">
          <span aria-hidden="true">⚠</span> {error}
        </p>
      )}
    </div>
  );
}

function Contact() {
  const [values, setValues] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [attempted, setAttempted] = useState(false);

  const errorCount = Object.values(errors).filter(Boolean).length;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setValues((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: undefined }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate(values);
    setErrors(validationErrors);
    setAttempted(true);

    if (Object.keys(validationErrors).length === 0) {
      setSubmitted(true);
      setAttempted(false);
      setValues(initialForm);
    } else {
      setSubmitted(false);
    }
  };

  return (
    <>
      <PageHeader
        eyebrow="Contact Us"
        title="Get in Touch With YSSE"
        description="Have a question, inquiry, or want to get involved? Send us a message below."
        image={headerImg}
        imageAlt="Support representative holding a headset"
        reverse
      />

      <Section tone="surface" containerClassName="grid gap-10 lg:grid-cols-5 lg:gap-12">
        {/* Contact information */}
        <div className="lg:col-span-2">
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.14em] text-brand-600">
            Contact Information
          </p>
          <h2 className="text-3xl font-extrabold tracking-tight text-brand-900">We&apos;d love to hear from you</h2>
          <p className="mt-4 leading-relaxed text-muted">
            Reach out to us directly, or use the inquiry form — our team will get back to you as
            soon as possible.
          </p>

          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
            {contactDetails.map((item) => (
              <li key={item.label} className="flex items-start gap-4 rounded-2xl border border-line bg-white p-4 shadow-card">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-xl" aria-hidden="true">
                  {item.icon}
                </span>
                <span className="min-w-0">
                  <span className="block text-sm font-bold text-brand-900">{item.label}</span>
                  <span className="block break-words text-sm text-muted">{item.value}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>

        {/* Form card */}
        <div className="rounded-3xl border border-line bg-white p-6 shadow-card sm:p-8 lg:col-span-3 lg:p-10">
          <AnimatePresence mode="wait">
            {submitted ? (
              <motion.div
                key="success"
                role="status"
                className="flex flex-col items-center py-10 text-center"
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.3 }}
              >
                <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-brand-100 text-3xl font-bold text-brand-700 ring-8 ring-brand-50">
                  ✓
                </div>
                <h3 className="text-2xl font-extrabold text-brand-900">Message Sent!</h3>
                <p className="mt-3 max-w-md text-sm leading-relaxed text-muted">
                  Thank you for reaching out. This is a frontend-only demo form, so your message was
                  not actually sent or stored anywhere.
                </p>
                <Button onClick={() => setSubmitted(false)} variant="outline" className="mt-8">
                  Send Another Message
                </Button>
              </motion.div>
            ) : (
              <motion.form
                key="form"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.25 }}
                onSubmit={handleSubmit}
                noValidate
                className="space-y-5"
              >
                <div>
                  <h3 className="text-xl font-extrabold text-brand-900">Send an Inquiry</h3>
                  <p className="mt-1 text-sm text-muted">All fields marked * are required.</p>
                </div>

                {attempted && errorCount > 0 && (
                  <div role="alert" className="flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
                    <span aria-hidden="true">⚠</span>
                    <span>
                      Please fix the {errorCount} highlighted {errorCount === 1 ? "field" : "fields"} before
                      submitting.
                    </span>
                  </div>
                )}

                <div className="grid gap-5 sm:grid-cols-2">
                  <FormField
                    id="fullName"
                    label="Full Name"
                    type="text"
                    autoComplete="name"
                    value={values.fullName}
                    onChange={handleChange}
                    placeholder="Your full name"
                    error={errors.fullName}
                  />
                  <FormField
                    id="email"
                    label="Email Address"
                    type="email"
                    autoComplete="email"
                    value={values.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    error={errors.email}
                  />
                </div>

                <FormField
                  id="subject"
                  label="Subject"
                  type="text"
                  value={values.subject}
                  onChange={handleChange}
                  placeholder="What is this about?"
                  error={errors.subject}
                />

                <FormField
                  id="message"
                  label="Message"
                  as="textarea"
                  rows={6}
                  value={values.message}
                  onChange={handleChange}
                  placeholder="Write your message here..."
                  error={errors.message}
                />

                <div className="flex flex-col-reverse gap-4 pt-2 sm:flex-row sm:items-center sm:justify-between">
                  <p className="text-xs text-muted">Frontend demo — no data is sent to a server.</p>
                  <Button type="submit" size="lg" className="w-full sm:w-auto">
                    Send Message
                  </Button>
                </div>
              </motion.form>
            )}
          </AnimatePresence>
        </div>
      </Section>
    </>
  );
}

export default Contact;
