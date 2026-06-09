import React, { useCallback, useRef, useState } from "react";
import { motion } from "framer-motion";

const BeforeAfter = ({ before, after, title, index = 0 }) => {
  const [pos, setPos] = useState(50);
  const containerRef = useRef(null);
  const dragging = useRef(false);

  const updateFromClientX = useCallback((clientX) => {
    const node = containerRef.current;
    if (!node) return;
    const rect = node.getBoundingClientRect();
    let pct = ((clientX - rect.left) / rect.width) * 100;
    pct = Math.max(0, Math.min(100, pct));
    setPos(pct);
  }, []);

  const onPointerDown = (e) => {
    dragging.current = true;
    updateFromClientX(e.clientX);
  };
  const onPointerMove = (e) => {
    if (dragging.current) updateFromClientX(e.clientX);
  };
  const onPointerUp = () => {
    dragging.current = false;
  };

  return (
    <motion.div
      className="ba-card"
      ref={containerRef}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerLeave={onPointerUp}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5, delay: (index % 6) * 0.08 }}
      whileHover={{ y: -6 }}
    >
      {/* After image (full size, underneath) */}
      <img
        className="ba-img"
        src={after}
        alt={`${title} after`}
        draggable="false"
      />
      <span className="ba-label ba-label--after">After</span>

      {/* Before image clipped from the right based on slider position */}
      <img
        className="ba-img ba-img--before"
        src={before}
        alt={`${title} before`}
        draggable="false"
        style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}
      />
      <span
        className="ba-label ba-label--before"
        style={{ opacity: pos > 12 ? 1 : 0 }}
      >
        Before
      </span>

      {/* Divider + handle */}
      <div className="ba-divider" style={{ left: `${pos}%` }}>
        <span className="ba-handle">
          <i className="uil uil-angle-left"></i>
          <i className="uil uil-angle-right"></i>
        </span>
      </div>

      <h3 className="ba-title">{title}</h3>
    </motion.div>
  );
};

export default BeforeAfter;
