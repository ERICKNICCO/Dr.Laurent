import React from "react";
import { motion } from "framer-motion";
import "./qualification.css";

const reveal = {
  initial: { opacity: 0, y: 60 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.15 },
  transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
};

const experiences = [
  {
    title: "Founder & Lead Dentist",
    company: "Smiles Dental Clinic",
    period: "2018 - Present",
    desc: "Leading a modern practice focused on general and cosmetic dentistry.",
  },
  {
    title: "Cosmetic Dentistry Fellowship",
    company: "Advanced Aesthetic Training",
    period: "2016 - 2017",
  },
  {
    title: "Associate Dentist",
    company: "City Dental Care",
    period: "2013 - 2018",
  },

  {
    title: "Doctor of Dental Surgery (DDS)",
    company: "School of Dentistry",
    period: "2008 - 2013",
  },
];

const Qualification = () => {
  return (
    <motion.section className="qualification section" id="experience" {...reveal}>
      <h2 className="section__title">Experience</h2>
      <span className="section__subtitle">Education &amp; Career</span>

      <div className="qualification__container container">
        <div className="qualification__sections">
          <div className="qualification__content qualification__content-active">
            {experiences.map((exp, index) => (
              <div className="qualification__data" key={index}>
                {index % 2 === 0 ? (
                  <>
                    <div>
                      <h3 className="qualification__title">{exp.title}</h3>
                      <span className="qualification__subtitle">{exp.company}</span>
                      {exp.desc && (
                        <p className="qualification__desc" style={{ fontSize: '0.8rem', marginTop: '0.5rem', fontStyle: 'italic' }}>
                          {exp.desc}
                        </p>
                      )}
                      <div className="qualification__calendar">
                        <i className="uil uil-calendar-alt"></i> {exp.period}
                      </div>
                    </div>
                    <div>
                      <span className="qualification__rounder"></span>
                      {index !== experiences.length - 1 && (
                        <span className="qualification__line"></span>
                      )}
                    </div>
                  </>
                ) : (
                  <>
                    <div></div>
                    <div>
                      <span className="qualification__rounder"></span>
                      {index !== experiences.length - 1 && (
                        <span className="qualification__line"></span>
                      )}
                    </div>
                    <div>
                      <h3 className="qualification__title">{exp.title}</h3>
                      <span className="qualification__subtitle">{exp.company}</span>
                      {exp.desc && (
                        <p className="qualification__desc" style={{ fontSize: '0.8rem', marginTop: '0.5rem', fontStyle: 'italic' }}>
                          {exp.desc}
                        </p>
                      )}
                      <div className="qualification__calendar">
                        <i className="uil uil-calendar-alt"></i> {exp.period}
                      </div>
                    </div>
                  </>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </motion.section>
  );
};

export default Qualification;
