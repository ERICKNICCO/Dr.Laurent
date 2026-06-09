import React, { useState } from "react";
import { motion } from "framer-motion";
import "./services.css";
import { useSiteContent } from "../../context/SiteContentContext";

// Icons stay in code; titles/descriptions/items come from the live content.
const icons = ["uil uil-medkit", "uil uil-smile", "uil uil-tooth"];

const reveal = {
  initial: { opacity: 0, y: 60 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.15 },
  transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
};

const Services = () => {
  const { services } = useSiteContent();
  const [toggleState, setToggleState] = useState(0);

  const toggleTab = (index) => {
    setToggleState(index);
  };

  return (
    <motion.section className="sevices section" id="services" {...reveal}>
      <h2 className="section__title">Services</h2>
      <span className="section__subtitle">What We Offer</span>

      <div className="services__container container grid">
        {services.map((service, i) => {
          const tab = i + 1;
          return (
            <motion.div
              className="services__content"
              key={i}
              whileHover={{ y: -8 }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
            >
              <div>
                <i className={`${icons[i] || "uil uil-medkit"} services__icon`}></i>
                <h3 className="services__title">{service.title}</h3>
              </div>

              <span onClick={() => toggleTab(tab)} className="services__button">
                View More
                <i className="uil uil-arrow-right services__button-icon"></i>
              </span>

              <div
                className={
                  toggleState === tab
                    ? "services__modal active-modal"
                    : "services__modal"
                }
              >
                <div className="services__modal-content">
                  <i
                    onClick={() => toggleTab(0)}
                    className="uil uil-times services__modal-close"
                  ></i>

                  <h3 className="services__modal-title">{service.title}</h3>
                  <p className="services__modal-description">
                    {service.description}
                  </p>

                  <ul className="services__modal-services grid">
                    {(service.items || []).map((item, idx) => (
                      <li className="services__modal-services" key={idx}>
                        <i className="uil uil-check-circle services__modal-icon"></i>
                        <p className="services__modal-info">{item}</p>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </motion.section>
  );
};

export default Services;
