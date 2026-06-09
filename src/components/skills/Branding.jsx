import React from "react";
import { motion } from "framer-motion";

const Branding = () => {
  return (
    <motion.div
      className="skills__content"
      whileHover={{ y: -8 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
    >
      <h3 className="skills__title">Cosmetic Dentistry</h3>

      <div className="skills__box">
        <div className="skills__group">
          <div className="skills__data">
            <i class="bx bx-badge-check"></i>

            <div>
              <h3 className="skills__name">Teeth Whitening</h3>
              <span className="skills__level">Brightening</span>
            </div>
          </div>

          <div className="skills__data">
            <i class="bx bx-badge-check"></i>

            <div>
              <h3 className="skills__name">Veneers</h3>
              <span className="skills__level">Porcelain</span>
            </div>
          </div>

          <div className="skills__data">
            <i class="bx bx-badge-check"></i>

            <div>
              <h3 className="skills__name">Bonding</h3>
              <span className="skills__level">Repair</span>
            </div>
          </div>
        </div>

        <div className="skills__group">
          <div className="skills__data">
            <i class="bx bx-badge-check"></i>

            <div>
              <h3 className="skills__name">Smile Makeover</h3>
              <span className="skills__level">Complete</span>
            </div>
          </div>

          <div className="skills__data">
            <i class="bx bx-badge-check"></i>

            <div>
              <h3 className="skills__name">Inlays & Onlays</h3>
              <span className="skills__level">Restorative</span>
            </div>
          </div>

          <div className="skills__data">
            <i class="bx bx-badge-check"></i>

            <div>
              <h3 className="skills__name">Contouring</h3>
              <span className="skills__level">Shaping</span>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default Branding;
