import React from "react";
import { motion } from "framer-motion";

const Frontend = () => {
  return (
    <motion.div
      className="skills__content"
      whileHover={{ y: -8 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
    >
      <h3 className="skills__title">General Dentistry</h3>

      <div className="skills__box">
        <div className="skills__group">
          <div className="skills__data">
            <i class="bx bx-badge-check"></i>

            <div>
              <h3 className="skills__name">Check-ups</h3>
              <span className="skills__level">Routine</span>
            </div>
          </div>

          <div className="skills__data">
            <i class="bx bx-badge-check"></i>

            <div>
              <h3 className="skills__name">Cleanings</h3>
              <span className="skills__level">Hygiene</span>
            </div>
          </div>

          <div className="skills__data">
            <i class="bx bx-badge-check"></i>

            <div>
              <h3 className="skills__name">Fillings</h3>
              <span className="skills__level">Tooth-coloured</span>
            </div>
          </div>
        </div>

        <div className="skills__group">
          <div className="skills__data">
            <i class="bx bx-badge-check"></i>

            <div>
              <h3 className="skills__name">Root Canals</h3>
              <span className="skills__level">Painless</span>
            </div>
          </div>

          <div className="skills__data">
            <i class="bx bx-badge-check"></i>

            <div>
              <h3 className="skills__name">Extractions</h3>
              <span className="skills__level">Gentle</span>
            </div>
          </div>

          <div className="skills__data">
            <i class="bx bx-badge-check"></i>

            <div>
              <h3 className="skills__name">Gum Care</h3>
              <span className="skills__level">Periodontal</span>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default Frontend;
