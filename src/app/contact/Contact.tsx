"use client";

import { useState, FormEvent } from "react";
import { HiMail, HiPhone, HiLocationMarker, HiClock } from "react-icons/hi";

const contactInfo = [
  {
    icon: HiMail,
    label: "Email Us",
    value: "support@imou.com",
    subvalue: "sales@imou.com",
  },
  {
    icon: HiPhone,
    label: "Call Us",
    value: "+1 (800) 555-IMOU",
    subvalue: "Mon–Fri, 9am–6pm EST",
  },
  {
    icon: HiLocationMarker,
    label: "Visit Us",
    value: "123 Security Blvd",
    subvalue: "Tech City, CA 90210",
  },
  {
    icon: HiClock,
    label: "Business Hours",
    value: "Mon – Fri: 9am – 6pm",
    subvalue: "Sat: 10am – 4pm",
  },
];

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Failed to send message");
      }

      setSubmitted(true);
      setFormData({ name: "", email: "", subject: "", message: "" });
      setTimeout(() => setSubmitted(false), 4000);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      {/* Page Header — Full-width image banner */}
      <section className="relative w-full h-72 sm:h-96 md:h-[28rem] overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?auto=format&fit=crop&w=1600&q=80"
          alt="Contact Us"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        {/* Dark gradient — heavier at bottom for mobile, left for desktop */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-black/30 to-black/70 sm:bg-gradient-to-r sm:from-black/75 sm:via-black/40 sm:to-black/10" />
        {/* Mobile: heading bottom-left | Desktop: full left-aligned content */}
        <div className="absolute inset-0 flex flex-col justify-end sm:justify-center px-5 sm:px-16 md:px-24 pb-5 sm:pb-0 sm:pt-16">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 bg-amber-500/20 border border-amber-400/40 text-amber-300 text-xs font-bold rounded-full mb-5 tracking-widest uppercase w-fit">
            <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse" />
            IMOU CONTACT
          </span>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-black text-white leading-tight mb-0 sm:mb-4 drop-shadow-lg">
            Get In <br />
            <span className="text-amber-400">Touch</span>
          </h1>
          <p className="hidden sm:block text-white/80 max-w-xl text-sm sm:text-base drop-shadow mt-2">
            Have a question, need support, or want to learn more about our
            products? We&apos;d love to hear from you.
          </p>
        </div>
      </section>

      {/* Contact Cards */}
      <section className="py-10 sm:py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {contactInfo.map((info, i) => (
              <div
                key={i}
                className="group p-6 rounded-2xl border border-gray-100 bg-white hover:shadow-lg hover:border-amber-100 transition-all duration-300 text-center"
              >
                <div className="w-12 h-12 rounded-xl bg-amber-50 text-accent flex items-center justify-center mx-auto mb-4 group-hover:bg-accent group-hover:text-white transition-colors duration-300">
                  <info.icon size={24} />
                </div>
                <h3 className="font-semibold text-foreground mb-1 text-sm">
                  {info.label}
                </h3>
                <p className="text-sm text-foreground font-medium">
                  {info.value}
                </p>
                <p className="text-xs text-muted mt-0.5">{info.subvalue}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Form + Map */}
      <section className="pb-14 sm:pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Contact Form */}
            <div className="bg-white rounded-2xl border border-gray-100 p-6 sm:p-8 shadow-sm">
              <h2 className="text-xl sm:text-2xl font-bold text-foreground mb-1">
                Send us a message
              </h2>
              <p className="text-sm text-muted mb-6">
                Fill in the form below and we&apos;ll get back to you within 24
                hours.
              </p>

              {submitted && (
                <div className="mb-6 p-4 bg-amber-50 border border-amber-200 rounded-xl text-amber-700 text-sm font-medium animate-fade-in">
                  ✓ Thank you! Your message has been sent successfully.
                </div>
              )}

              {error && (
                <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-xl text-red-700 text-sm font-medium">
                  ✗ {error}
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="name"
                      className="block text-sm font-medium text-foreground mb-1.5"
                    >
                      Full Name
                    </label>
                    <input
                      id="name"
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) =>
                        setFormData({ ...formData, name: e.target.value })
                      }
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-amber-200 focus:border-accent transition-all"
                      placeholder="John Doe"
                      disabled={loading}
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="email"
                      className="block text-sm font-medium text-foreground mb-1.5"
                    >
                      Email Address
                    </label>
                    <input
                      id="email"
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) =>
                        setFormData({ ...formData, email: e.target.value })
                      }
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-amber-200 focus:border-accent transition-all"
                      placeholder="john@example.com"
                      disabled={loading}
                    />
                  </div>
                </div>
                <div>
                  <label
                    htmlFor="subject"
                    className="block text-sm font-medium text-foreground mb-1.5"
                  >
                    Subject
                  </label>
                  <input
                    id="subject"
                    type="text"
                    required
                    value={formData.subject}
                    onChange={(e) =>
                      setFormData({ ...formData, subject: e.target.value })
                    }
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-amber-200 focus:border-accent transition-all"
                    placeholder="How can we help?"
                    disabled={loading}
                  />
                </div>
                <div>
                  <label
                    htmlFor="message"
                    className="block text-sm font-medium text-foreground mb-1.5"
                  >
                    Message
                  </label>
                  <textarea
                    id="message"
                    required
                    rows={5}
                    value={formData.message}
                    onChange={(e) =>
                      setFormData({ ...formData, message: e.target.value })
                    }
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-amber-200 focus:border-accent transition-all resize-none"
                    placeholder="Tell us more about your inquiry..."
                    disabled={loading}
                  />
                </div>
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-3 bg-accent text-white font-semibold rounded-xl hover:bg-accent-hover transition-all duration-300 shadow-md hover:shadow-lg cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {loading ? "Sending..." : "Send Message"}
                </button>
              </form>
            </div>

            {/* Map Placeholder */}
            <div className="rounded-2xl overflow-hidden border border-gray-100 shadow-sm min-h-[400px] flex flex-col">
              <div className="flex-1 bg-gray-100 flex items-center justify-center relative">
                <iframe
                  title="Location Map"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d423286.27404345275!2d-118.69192113701145!3d34.02016130653294!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x80c2c75ddc27da13%3A0xe22fdf6f254608f4!2sLos%20Angeles%2C%20CA!5e0!3m2!1sen!2sus!4v1700000000000!5m2!1sen!2sus"
                  className="w-full h-full min-h-[400px] border-0"
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}