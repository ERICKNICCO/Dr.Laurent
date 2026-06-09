import React from "react";
import { motion } from "framer-motion";
import "./skills.css";
import Frontend from "./Frontend";
import Branding from "./Branding";
import Photography from "./Photography";

const reveal = {
  initial: { opacity: 0, y: 60 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.15 },
  transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
};

const Skills = () => {
  return (
    <motion.section className="skills section" id="skills" {...reveal}>
      <h2 className="section__title">Expertise</h2>
      <span className="section__subtitle">Treatments we offer</span>

      <div className="skills__container container grid">
        <Frontend />
        <Branding />
        <Photography />
      </div>
    </motion.section>
  );
};

export default Skills;
