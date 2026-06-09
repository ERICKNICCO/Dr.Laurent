import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import "./home.css";

// Staggered entrance for the hero text block.
const container = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.15, delayChildren: 0.2 },
  },
};

const item = {
  hidden: { opacity: 0, y: 30 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
  },
};

const roles = [
  "General Dentist",
  "Cosmetic Dentist",
  "Implant Specialist"
];

const descriptions = {
  "General Dentist":
      "I'm Dr. Laurent, a caring general dentist at Smiles Dental Clinic, dedicated to keeping your smile healthy with gentle, modern care.",
  "Cosmetic Dentist":
      "From teeth whitening to veneers and full smile makeovers, I help you achieve the confident, natural smile you've always wanted.",
  "Implant Specialist":
      "Using the latest techniques, I restore missing teeth with durable, natural-looking dental implants and restorations."
};

const Data = () => {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prevIndex) => (prevIndex + 1) % roles.length);
    }, 2500); // 2.5s interval
    return () => clearInterval(interval);
  }, []);

  const currentRole = roles[index];

  return (
      <motion.div
          className="home__data"
          variants={container}
          initial="hidden"
          animate="show"
      >
        <motion.h1 className="home__title" variants={item}>
          Dr. Laurent
          <svg
              width="36"
              height="36"
              viewBox="0 0 48 48"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="home__hand"
          >
            {/* SVG Path Content Remains Unchanged */}
          </svg>
        </motion.h1>
        <motion.h3 className="home__subtitle fade-in" variants={item}>
          {currentRole}
        </motion.h3>
        <motion.p className="home__description fade-in" variants={item}>
          {descriptions[currentRole]}
        </motion.p>

        <motion.a
            href="#contact"
            className="button button--flex"
            variants={item}
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
        >
          Book Appointment
          <svg
              className="button__icon"
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
          >
            <path
                d="M14.2199 21.9352C13.0399 21.9352 11.3699 21.1052 10.0499 17.1352L9.32988 14.9752L7.16988 14.2552C3.20988 12.9352 2.37988 11.2652 2.37988 10.0852C2.37988 8.91525 3.20988 7.23525 7.16988 5.90525L15.6599 3.07525C17.7799 2.36525 19.5499 2.57525 20.6399 3.65525C21.7299 4.73525 21.9399 6.51525 21.2299 8.63525L18.3999 17.1252C17.0699 21.1052 15.3999 21.9352 14.2199 21.9352Z"
                fill="var(--container-color)"
            ></path>
            <path
                d="M10.11 14.7052C9.92005 14.7052 9.73005 14.6352 9.58005 14.4852C9.29005 14.1952 9.29005 13.7152 9.58005 13.4252L13.16 9.83518C13.45 9.54518 13.93 9.54518 14.22 9.83518C14.51 10.1252 14.51 10.6052 14.22 10.8952L10.64 14.4852C10.5 14.6352 10.3 14.7052 10.11 14.7052Z"
                fill="var(--container-color)"
            ></path>
          </svg>
        </motion.a>
      </motion.div>
  );
};

export default Data;
