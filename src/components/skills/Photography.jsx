import React from "react";
import { motion } from "framer-motion";

const Restorative = () => {
  return (
    <motion.div
      className="skills__content"
      whileHover={{ y: -8 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
    >
      <h3 className="skills__title">Restorative & Ortho</h3>

      <div className="skills__box">
        <div className="skills__group">
          <div className="skills__data">
            <i class="bx bx-badge-check"></i>

            <div>
              <h3 className="skills__name">Dental Implants</h3>
              <span className="skills__level">Titanium</span>
            </div>
          </div>

          <div className="skills__data">
            <i class="bx bx-badge-check"></i>

            <div>
              <h3 className="skills__name">Crowns & Bridges</h3>
              <span className="skills__level">Custom</span>
            </div>
          </div>

          <div className="skills__data">
            <i class="bx bx-badge-check"></i>

            <div>
              <h3 className="skills__name">Dentures</h3>
              <span className="skills__level">Full / Partial</span>
            </div>
          </div>
        </div>

        <div className="skills__group">
          <div className="skills__data">
            <i class="bx bx-badge-check"></i>

            <div>
              <h3 className="skills__name">Braces</h3>
              <span className="skills__level">Alignment</span>
            </div>
          </div>

          <div className="skills__data">
            <i class="bx bx-badge-check"></i>

            <div>
              <h3 className="skills__name">Clear Aligners</h3>
              <span className="skills__level">Invisible</span>
            </div>
          </div>

          <div className="skills__data">
            <i class="bx bx-badge-check"></i>

            <div>
              <h3 className="skills__name">Night Guards</h3>
              <span className="skills__level">Protective</span>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default Restorative;
