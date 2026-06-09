import React from "react";
import { motion } from "framer-motion";
import { useSiteContent } from "../../context/SiteContentContext";

const boxes = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12 } },
};

const box = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.45 } },
};

const Info = () => {
  const { about } = useSiteContent();

  return (
    <motion.div
      className="about__info grid"
      variants={boxes}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.4 }}
    >
      <motion.div className="about__box" variants={box} whileHover={{ y: -6 }}>
        <i class="bx bx-award about__icon"></i>
        <h3 className="about__title">Experience</h3>
        <span className="about__subtitle">{about.experienceYears}</span>
      </motion.div>

      <motion.div className="about__box" variants={box} whileHover={{ y: -6 }}>
        <i class="bx bx-smile about__icon"></i>
        <h3 className="about__title">Happy Patients</h3>
        <span className="about__subtitle">{about.happyPatients}</span>
      </motion.div>

      <motion.div className="about__box" variants={box} whileHover={{ y: -6 }}>
        <i class="bx bx-plus-medical about__icon"></i>
        <h3 className="about__title">Emergency Care</h3>
        <span className="about__subtitle">{about.emergency}</span>
      </motion.div>
    </motion.div>
  );
};

export default Info;
