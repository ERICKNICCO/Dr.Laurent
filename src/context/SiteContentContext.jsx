import React, { createContext, useContext, useEffect, useState } from "react";
import { supabase } from "../supabase/supabaseClient";

// Default content = what's shown before the dentist edits anything in /admin.
// Every field here can be overridden in real time from Firestore (siteContent/main).
export const defaultContent = {
  about: {
    description:
      "I'm Dr. Laurent, founder of Smiles Dental Clinic, specializing in general and cosmetic dentistry. From routine check-ups and gentle cleanings to teeth whitening, veneers, and complete smile makeovers, my goal is to deliver comfortable, high-quality care that leaves every patient smiling with confidence.",
    experienceYears: "12+ Years",
    happyPatients: "2,000 +",
    emergency: "Available 24/7",
  },
  services: [
    {
      title: "General Dentistry",
      description:
        "Comprehensive care to keep your teeth and gums healthy for life.",
      items: [
        "Routine check-ups and X-rays.",
        "Professional cleanings and scaling.",
        "Tooth-coloured fillings.",
        "Painless root canal therapy.",
        "Gentle extractions and gum care.",
      ],
    },
    {
      title: "Cosmetic Dentistry",
      description:
        "Transform your smile with our range of aesthetic treatments.",
      items: [
        "Professional teeth whitening.",
        "Porcelain veneers for a flawless smile.",
        "Cosmetic bonding and reshaping.",
        "Complete smile makeovers.",
        "Inlays, onlays and contouring.",
      ],
    },
    {
      title: "Restorative & Implants",
      description:
        "Rebuild and protect your smile with durable, natural-looking results.",
      items: [
        "Dental implants for missing teeth.",
        "Crowns and bridges.",
        "Full and partial dentures.",
        "Braces and clear aligners.",
        "Custom night guards.",
      ],
    },
  ],
  contact: {
    email: "hello@smilesdental.com",
    whatsapp: "255000000000",
    instagram: "https://instagram.com/smilesdentalclinic",
    facebook: "https://facebook.com/smilesdentalclinic",
    hours: "Mon – Sat: 9:00 AM – 6:00 PM",
  },
};

const SiteContentContext = createContext(defaultContent);

export const useSiteContent = () => useContext(SiteContentContext);

// Merge a Supabase row over the defaults so a partial row never blanks the site.
const mergeContent = (data) => ({
  about: { ...defaultContent.about, ...(data?.about || {}) },
  services:
    Array.isArray(data?.services) && data.services.length
      ? data.services
      : defaultContent.services,
  contact: { ...defaultContent.contact, ...(data?.contact || {}) },
});

export const SiteContentProvider = ({ children }) => {
  const [content, setContent] = useState(defaultContent);

  useEffect(() => {
    let mounted = true;

    // Initial load
    supabase
      .from("site_content")
      .select("about, services, contact")
      .eq("id", "main")
      .single()
      .then(({ data, error }) => {
        if (error) {
          console.warn("Site content unavailable, using defaults:", error.message);
          return;
        }
        if (mounted && data) setContent(mergeContent(data));
      });

    // Realtime: any edit in /admin pushes to every visitor instantly.
    const channel = supabase
      .channel("site_content_changes")
      .on(
        "postgres_changes",
        { event: "*", schema: "public", table: "site_content" },
        (payload) => {
          if (mounted && payload.new) setContent(mergeContent(payload.new));
        }
      )
      .subscribe();

    return () => {
      mounted = false;
      supabase.removeChannel(channel);
    };
  }, []);

  return (
    <SiteContentContext.Provider value={content}>
      {children}
    </SiteContentContext.Provider>
  );
};
