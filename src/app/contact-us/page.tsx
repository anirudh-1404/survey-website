import type { Metadata } from "next";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { ContactForm } from "@/components/contact/ContactForm";
import { Shield, MessageSquareText, Mail, Clock, MapPin, Phone, UserCheck } from "lucide-react";
import Link from "next/link";
import { absoluteUrl } from "@/lib/site-url";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Direct communication channel for editorial inquiries, empirical research feedback, and public survey proposals.",
  alternates: {
    canonical: absoluteUrl("/contact-us"),
  },
  openGraph: {
    title: "Contact Us | SayNow",
    description:
      "Direct communication channel for editorial inquiries, empirical research feedback, and public survey proposals.",
    url: absoluteUrl("/contact-us"),
    siteName: "SayNow",
    type: "website",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function ContactUsPage() {
  return (
    <div className="flex min-h-screen flex-col bg-[#090a0f] text-zinc-100">
      <Navbar />

      <main className="flex-1 py-12 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 space-y-8">
          {/* Header Section (Form Only - No phone, email, address, or external contact details) */}
          <div className="text-center space-y-3">
            <div className="inline-flex items-center gap-1.5 rounded-full border border-rose-500/30 bg-rose-950/20 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-rose-300">
              <MessageSquareText className="h-3.5 w-3.5" />
              <span>Direct Editorial Dispatch</span>
            </div>

            <h1 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
              Contact the Editorial Board
            </h1>

            <p className="mx-auto max-w-xl text-sm leading-relaxed text-zinc-400">
              Submit research corrections, data references, investigative leads, or
              methodology queries directly to our research and moderation desk.
            </p>
          </div>

          {/* Direct Contact, Response Time & Grievance Officer */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="rounded-xl border border-white/10 bg-[#10121a] p-5 space-y-3">
              <h2 className="text-sm font-bold text-white uppercase tracking-wider">
                Editorial &amp; General Contact
              </h2>
              <div className="space-y-2 text-xs sm:text-sm text-zinc-300">
                <p className="flex items-center gap-2">
                  <Mail className="h-4 w-4 text-rose-400 shrink-0" />
                  <a
                    href="mailto:info@saynow.in"
                    className="hover:text-white underline"
                  >
                    info@saynow.in
                  </a>
                </p>
                <p className="flex items-center gap-2">
                  <Phone className="h-4 w-4 text-rose-400 shrink-0" />
                  <span>+91 85590 25075</span>
                </p>
                <p className="flex items-center gap-2">
                  <Clock className="h-4 w-4 text-rose-400 shrink-0" />
                  <span>Expected response time: within 2 working days</span>
                </p>
                <p className="flex items-start gap-2">
                  <MapPin className="h-4 w-4 text-rose-400 shrink-0 mt-0.5" />
                  <span>
                    47B, Har Gobind Avenue, Sher Shah Suri Road, Amritsar, Punjab,
                    India
                  </span>
                </p>
              </div>
            </div>

            <div className="rounded-xl border border-white/10 bg-[#10121a] p-5 space-y-3">
              <h2 className="text-sm font-bold text-white uppercase tracking-wider flex items-center gap-1.5">
                <UserCheck className="h-4 w-4 text-rose-400" />
                <span>Grievance Officer</span>
              </h2>
              <div className="space-y-1.5 text-xs sm:text-sm text-zinc-300">
                <p>
                  <strong className="text-white">Name:</strong> Rishabh Loomba
                </p>
                <p>
                  <strong className="text-white">Email:</strong>{" "}
                  <a
                    href="mailto:info@saynow.in"
                    className="text-rose-400 hover:text-rose-300 underline"
                  >
                    info@saynow.in
                  </a>
                </p>
                <p className="text-xs text-zinc-400 leading-relaxed pt-1">
                  Under the IT Act, 2000, complaints are acknowledged within 24
                  hours and resolved within 15 days. See{" "}
                  <Link
                    href="/privacy-policy#grievance"
                    className="text-rose-400 hover:text-rose-300 underline"
                  >
                    Privacy Policy
                  </Link>
                  .
                </p>
              </div>
            </div>
          </div>

          {/* Contact Form Container */}
          <ContactForm />

          {/* Privacy & Governance Notice */}
          <div className="rounded-lg border border-white/5 bg-white/[0.02] p-4 text-xs text-zinc-500 flex items-start gap-3">
            <Shield className="h-4 w-4 text-zinc-400 shrink-0 mt-0.5" />
            <p className="leading-relaxed">
              <strong className="text-zinc-300">Data Confidentiality:</strong> All
              submissions are received directly into a restricted administrative queue.
              SayNow never shares, sells, or publicly disseminates correspondent contact
              details without explicit authorization.
            </p>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
