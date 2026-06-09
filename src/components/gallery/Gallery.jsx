import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { supabase } from "../../supabase/supabaseClient";
import "./gallery.css";
import BeforeAfter from "./BeforeAfter";

const CACHE_KEY = "smiles_gallery_cache";

// Read the last successfully-loaded gallery from the browser so offline /
// slow connections show the dentist's real cases instead of a blank section.
const readCache = () => {
  try {
    const raw = localStorage.getItem(CACHE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
};

const Gallery = () => {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [visibleCount, setVisibleCount] = useState(6);
  const [cases, setCases] = useState(readCache);

  // Live subscription: any upload/delete in /admin updates the gallery instantly.
  useEffect(() => {
    let mounted = true;

    const load = async () => {
      const { data, error } = await supabase
        .from("gallery")
        .select("*")
        .order("created_at", { ascending: false });

      // Offline / network error: keep whatever is already cached on screen.
      if (error) {
        console.warn("Gallery unavailable, keeping cached cases:", error.message);
        return;
      }

      const items = (data || []).map((row) => ({
        id: row.id,
        title: row.title,
        before: row.before_url,
        after: row.after_url,
        category: row.category,
      }));

      if (mounted) setCases(items);
      try {
        localStorage.setItem(CACHE_KEY, JSON.stringify(items));
      } catch {
        /* ignore storage quota errors */
      }
    };

    load();

    const channel = supabase
      .channel("gallery_changes")
      .on(
        "postgres_changes",
        { event: "*", schema: "public", table: "gallery" },
        () => load()
      )
      .subscribe();

    return () => {
      mounted = false;
      supabase.removeChannel(channel);
    };
  }, []);

  const categories = ["All", "Cosmetic", "Restorative", "Orthodontics", "General"];

  const filteredCases =
    selectedCategory === "All"
      ? cases
      : cases.filter((item) => item.category === selectedCategory);

  const visibleCases = filteredCases.slice(0, visibleCount);

  return (
    <section className="gallery section" id="portfolio">
      <h2 className="section__title">Smile Gallery</h2>
      <span className="section__subtitle">
        Real results from our patients. <br />
        Drag the slider to see the transformation.
      </span>

      {cases.length === 0 ? (
        <p className="gallery__empty">Our smile gallery is coming soon.</p>
      ) : (
        <>
          <div className="gallery__filters">
            {categories.map((category) => (
              <button
                key={category}
                className={`filter-btn ${
                  selectedCategory === category ? "active" : ""
                }`}
                onClick={() => {
                  setSelectedCategory(category);
                  setVisibleCount(6);
                }}
              >
                {category}
              </button>
            ))}
          </div>

          <div className="gallery-grid">
            {visibleCases.map((item, i) => (
              <BeforeAfter
                key={item.id}
                index={i}
                before={item.before}
                after={item.after}
                title={item.title}
              />
            ))}
          </div>

          {visibleCount < filteredCases.length && (
            <div className="load-more-container">
              <motion.button
                className="load-more-btn"
                onClick={() => setVisibleCount((prev) => prev + 6)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.96 }}
              >
                Load More
              </motion.button>
            </div>
          )}
        </>
      )}
    </section>
  );
};

export default Gallery;
