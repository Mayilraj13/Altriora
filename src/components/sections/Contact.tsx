"use client";

import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import {
  Send,
  Phone,
  Mail,
  MapPin,
  ArrowUpRight,
  Check,
  Loader2,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/lib/data";

const projectTypes = [
  "Website",
  "Mobile App",
  "AI Solution",
  "Business Software",
  "UI/UX Design",
  "SEO & Performance",
  "Other",
];

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    // Simulate submission
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 1500);
  };

  return (
    <section
      id="contact"
      ref={ref}
      className="relative bg-gray-50 py-16 md:py-24"
    >
      {/* Decorative background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 right-0 h-72 w-72 rounded-full bg-primary/5 blur-3xl" />
        <div className="absolute bottom-20 left-0 h-72 w-72 rounded-full bg-accent/5 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mx-auto mb-14 max-w-2xl text-center"
        >
          <span className="mb-4 inline-block rounded-full bg-primary/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-primary">
            Contact
          </span>
          <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
            Let&apos;s Start a Conversation
          </h2>
          <p className="mt-4 text-lg text-gray-600">
            Tell us about your project and we&apos;ll get back to you within 24
            hours with a personalized proposal.
          </p>
        </motion.div>

        <div className="grid gap-10 lg:grid-cols-5">
          {/* Contact Info Sidebar */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="lg:col-span-2 space-y-6"
          >
            {/* Contact Cards */}
            {[
              {
                icon: Mail,
                label: "Email Us",
                value: siteConfig.email,
                href: `mailto:${siteConfig.email}`,
              },
              {
                icon: Phone,
                label: "Call Us",
                value: siteConfig.phone,
                href: `tel:${siteConfig.phone}`,
              },
              {
                icon: MapPin,
                label: "Visit Us",
                value: siteConfig.address,
                href: null,
              },
            ].map((item) => (
              <div
                key={item.label}
                className="group rounded-2xl border border-gray-100 bg-white p-5 shadow-sm transition-all duration-300 hover:shadow-md"
              >
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    <item.icon className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-gray-500">
                      {item.label}
                    </p>
                    {item.href ? (
                      <a
                        href={item.href}
                        className="mt-0.5 block text-sm font-medium text-gray-900 hover:text-primary transition-colors"
                      >
                        {item.value}
                      </a>
                    ) : (
                      <p className="mt-0.5 text-sm font-medium text-gray-900">
                        {item.value}
                      </p>
                    )}
                  </div>
                </div>
              </div>
            ))}

            {/* WhatsApp CTA */}
            <a
              href="#"
              className="flex items-center gap-3 rounded-2xl bg-gradient-to-r from-green-500 to-green-600 p-5 text-white shadow-md transition-all duration-300 hover:shadow-lg hover:-translate-y-0.5"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/20">
                <Phone className="h-5 w-5" />
              </div>
              <div>
                <p className="text-sm font-semibold">Chat on WhatsApp</p>
                <p className="text-xs text-white/80">
                  Quick replies within minutes
                </p>
              </div>
              <ArrowUpRight className="ml-auto h-5 w-5 shrink-0" />
            </a>

            {/* Map placeholder */}
            <div className="h-40 rounded-2xl bg-gradient-to-br from-gray-200 to-gray-300 flex items-center justify-center overflow-hidden">
              <div className="text-center">
                <MapPin className="mx-auto h-6 w-6 text-gray-400" />
                <p className="mt-1 text-xs text-gray-500">
                  Interactive Map
                </p>
              </div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="lg:col-span-3"
          >
            {submitted ? (
              <div className="flex flex-col items-center justify-center rounded-2xl border border-green-100 bg-green-50 p-12 text-center">
                <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-green-100">
                  <Check className="h-8 w-8 text-green-600" />
                </div>
                <h3 className="text-xl font-bold text-gray-900">
                  Message Sent Successfully!
                </h3>
                <p className="mt-2 text-sm text-gray-600">
                  Thank you for reaching out. Our team will review your message
                  and get back to you within 24 hours.
                </p>
                <Button
                  variant="outline"
                  className="mt-6 rounded-full"
                  onClick={() => setSubmitted(false)}
                >
                  Send Another Message
                </Button>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="rounded-2xl border border-gray-100 bg-white p-6 sm:p-8 shadow-sm"
              >
                <div className="grid gap-5 sm:grid-cols-2">
                  {/* Name */}
                  <div>
                    <label className="mb-1.5 block text-sm font-medium text-gray-700">
                      Full Name <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="John Smith"
                      className="w-full rounded-xl border border-gray-200 bg-gray-50/50 px-4 py-2.5 text-sm text-gray-900 placeholder:text-gray-400 focus:border-primary/50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-primary/10 transition-all"
                    />
                  </div>

                  {/* Email */}
                  <div>
                    <label className="mb-1.5 block text-sm font-medium text-gray-700">
                      Email Address <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="john@company.com"
                      className="w-full rounded-xl border border-gray-200 bg-gray-50/50 px-4 py-2.5 text-sm text-gray-900 placeholder:text-gray-400 focus:border-primary/50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-primary/10 transition-all"
                    />
                  </div>

                  {/* Phone */}
                  <div>
                    <label className="mb-1.5 block text-sm font-medium text-gray-700">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      placeholder="+1 (555) 000-0000"
                      className="w-full rounded-xl border border-gray-200 bg-gray-50/50 px-4 py-2.5 text-sm text-gray-900 placeholder:text-gray-400 focus:border-primary/50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-primary/10 transition-all"
                    />
                  </div>

                  {/* Company */}
                  <div>
                    <label className="mb-1.5 block text-sm font-medium text-gray-700">
                      Company Name
                    </label>
                    <input
                      type="text"
                      placeholder="Your Company Ltd."
                      className="w-full rounded-xl border border-gray-200 bg-gray-50/50 px-4 py-2.5 text-sm text-gray-900 placeholder:text-gray-400 focus:border-primary/50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-primary/10 transition-all"
                    />
                  </div>

                  {/* Project Type */}
                  <div>
                    <label className="mb-1.5 block text-sm font-medium text-gray-700">
                      Project Type <span className="text-red-500">*</span>
                    </label>
                    <select
                      required
                      className="w-full rounded-xl border border-gray-200 bg-gray-50/50 px-4 py-2.5 text-sm text-gray-900 focus:border-primary/50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-primary/10 transition-all"
                    >
                      <option value="">Select a project type</option>
                      {projectTypes.map((type) => (
                        <option key={type} value={type}>
                          {type}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Budget */}
                  <div>
                    <label className="mb-1.5 block text-sm font-medium text-gray-700">
                      Budget Range
                    </label>
                    <select className="w-full rounded-xl border border-gray-200 bg-gray-50/50 px-4 py-2.5 text-sm text-gray-900 focus:border-primary/50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-primary/10 transition-all">
                      <option value="">Select budget range</option>
                      <option value="< $1,000">&lt; $1,000</option>
                      <option value="$1,000 - $5,000">
                        $1,000 - $5,000
                      </option>
                      <option value="$5,000 - $15,000">
                        $5,000 - $15,000
                      </option>
                      <option value="$15,000 - $50,000">
                        $15,000 - $50,000
                      </option>
                      <option value="$50,000+">$50,000+</option>
                      <option value="Not sure">Not sure yet</option>
                    </select>
                  </div>
                </div>

                {/* Message */}
                <div className="mt-5">
                  <label className="mb-1.5 block text-sm font-medium text-gray-700">
                    Tell Us About Your Project{" "}
                    <span className="text-red-500">*</span>
                  </label>
                  <textarea
                    required
                    rows={4}
                    placeholder="Describe your project, goals, timeline, and any specific requirements..."
                    className="w-full rounded-xl border border-gray-200 bg-gray-50/50 px-4 py-2.5 text-sm text-gray-900 placeholder:text-gray-400 focus:border-primary/50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-primary/10 transition-all resize-none"
                  />
                </div>

                {/* Submit */}
                <div className="mt-6 flex items-center justify-between">
                  <p className="text-xs text-gray-400">
                    We respect your privacy. Your information is safe with us.
                  </p>
                  <Button
                    type="submit"
                    variant="gradient"
                    size="lg"
                    className="rounded-full"
                    disabled={loading}
                  >
                    {loading ? (
                      <>
                        <Loader2 className="mr-1 h-4 w-4 animate-spin" />
                        Sending...
                      </>
                    ) : (
                      <>
                        Send Message
                        <Send className="ml-1 h-4 w-4" />
                      </>
                    )}
                  </Button>
                </div>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
