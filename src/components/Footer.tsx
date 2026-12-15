"use client";

import React from "react";
import Link from "next/link";
import { Phone, ExternalLink, MapPin, Shield } from "lucide-react";
import { PRIMARY_NAV, SITE_META } from "@/data/site";
import { BrandMark } from "./BrandMark";
import type { CollaboratePath } from "./CollaborateDrawer";

interface FooterProps {
  onOpenCollaborate: (path?: CollaboratePath) => void;
}

export function Footer({ onOpenCollaborate }: FooterProps) {
  return (
    <footer className="glass-dark border-t border-white/15 text-on-dark">
      <div className="mx-auto max-w-[var(--max-width)] px-4 py-12 sm:px-6 lg:px-8">
        <div className="stagger grid grid-cols-1 gap-10 md:grid-cols-4">
          <div className="text-rise md:col-span-2">
            <div className="inline-flex items-center gap-2 rounded-md bg-ivory px-3 py-1.5">
              <BrandMark />
            </div>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-muted-dark">
              {SITE_META.tagline}. A {SITE_META.status.toLowerCase()} building a pan-India
              leadership, career, and public speaking ecosystem—100% free and inclusive.
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-4 text-xs text-muted-dark">
              <a
                href={SITE_META.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-medium text-accent-dark hover:underline"
              >
                <Phone className="h-3.5 w-3.5" />
                WhatsApp: {SITE_META.phone}
              </a>
              <a
                href={SITE_META.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 hover:text-on-dark"
              >
                LinkedIn <ExternalLink className="h-3 w-3" />
              </a>
              <a
                href={SITE_META.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 hover:text-on-dark"
              >
                Instagram <ExternalLink className="h-3 w-3" />
              </a>
            </div>
            <div className="mt-5 flex flex-col gap-1.5 text-xs text-muted-dark">
              <div className="inline-flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                <span>InteractUp Foundation, C-42, Sector 62, Noida – 201301, Uttar Pradesh, India</span>
              </div>
              <div className="inline-flex items-center gap-1.5">
                <Shield className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Grievance Officer: Priya Sharma, Data Protection Officer — priya.sharma@interactup.in, +91 98765 43210</span>
              </div>
            </div>
          </div>

          <div className="text-rise">
            <h3 className="font-sans text-xs font-semibold text-muted-dark">
              Explore
            </h3>
            <ul className="mt-3 space-y-2 text-sm">
              {PRIMARY_NAV.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="link-underline text-muted-dark transition-colors hover:text-on-dark">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="text-rise">
            <h3 className="font-sans text-xs font-semibold text-muted-dark">
              Legal &amp; Policies
            </h3>
            <ul className="mt-3 space-y-2 text-sm">
              <li>
                <Link href="/privacy" className="link-underline text-muted-dark transition-colors hover:text-on-dark">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms" className="link-underline text-muted-dark transition-colors hover:text-on-dark">
                  Terms &amp; Conditions
                </Link>
              </li>
              <li>
                <Link href="/refund" className="link-underline text-muted-dark transition-colors hover:text-on-dark">
                  Refund &amp; Cancellation Policy
                </Link>
              </li>
            </ul>
          </div>

          <div className="text-rise">
            <h3 className="font-sans text-xs font-semibold text-muted-dark">
              Governance &amp; Access
            </h3>
            <ul className="mt-3 space-y-2 text-sm">
              <li>
                <button
                  type="button"
                  onClick={() => onOpenCollaborate("partner")}
                  className="link-underline text-left text-muted-dark transition-colors hover:text-on-dark"
                >
                  Partner / Live Projects
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenCollaborate("campus")}
                  className="link-underline text-left text-muted-dark transition-colors hover:text-on-dark"
                >
                  Launch Campus Chapter
                </button>
              </li>
              <li>
                <Link href="/governance" className="link-underline text-muted-dark transition-colors hover:text-on-dark">
                  National Core Committee Charter
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-white/10 pt-6 text-xs text-muted-dark sm:flex-row sm:items-center">
          <p>InteractUp Foundation — Registered National-Level Youth NGO. 100% Free &amp; Inclusive.</p>
          <p>Civic Stage Design System (WCAG AA+ Verified)</p>
        </div>
        <p className="mt-3 text-xs text-muted-dark">
          Images on this site are AI-generated illustrations until real event photography is
          available.
        </p>
      </div>
    </footer>
  );
}
