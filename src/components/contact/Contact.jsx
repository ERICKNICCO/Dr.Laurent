import React, { useRef } from "react";
import { motion } from "framer-motion";
import emailjs from "@emailjs/browser";
import "./contact.css";
import { useSiteContent } from "../../context/SiteContentContext";

const reveal = {
  initial: { opacity: 0, y: 60 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.15 },
  transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
};

const Contact = () => {
  const { contact } = useSiteContent();
  const form = useRef();

  const sendEmail = (e) => {
    e.preventDefault();

    emailjs
        .sendForm(
            "YOUR_SERVICE_ID",
            "YOUR_TEMPLATE_ID",
            form.current,
            "YOUR_PUBLIC_KEY"
        )
        .then(
            (result) => {
              console.log(result.text);
            },
            (error) => {
              console.log(error.text);
            }
        );
  };

  return (
      <motion.section className="contact section" id="contact" {...reveal}>
        <h2 className="section__title">Get in Touch</h2>
        <span className="section__subtitle">Book your visit</span>

        <div className="contact__container container grid">
          <div className="contact__content">
            <h3 className="contact__title">Talk to Us</h3>

            <div className="contact__info contact__info-3col">
              <div className="contact__card">
                <i className="bx bx-mail-send"></i>
                <h3 className="contact__card-title">Email</h3>
                <a href={`mailto:${contact.email}`} className="contact__button">
                  Write us <i className="bx bx-right-arrow-alt contact__button-icon"></i>
                </a>
              </div>

              <div className="contact__card">
                <i className="bx bxl-whatsapp"></i>
                <h3 className="contact__card-title">WhatsApp</h3>
                <a
                  href={`https://wa.me/${contact.whatsapp}?text=${encodeURIComponent("👋 Hello Smiles Dental Clinic, I would like to book a dental appointment.")}`}
                  className="contact__button"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Chat now <i className="bx bx-right-arrow-alt contact__button-icon"></i>
                </a>
              </div>

              <div className="contact__card">
                <i className="bx bxl-instagram"></i>
                <h3 className="contact__card-title">Instagram</h3>
                <a href={contact.instagram} className="contact__button">
                  Follow us <i className="bx bx-right-arrow-alt contact__button-icon"></i>
                </a>
              </div>
            </div>

            {contact.hours && (
              <p className="contact__hours">
                <i className="bx bx-time-five"></i> {contact.hours}
              </p>
            )}
          </div>

          <div className="contact__content">
            <h3 className="contact__title">Request an appointment</h3>

            <form ref={form} onSubmit={sendEmail} className="contact__form">
              <div className="contact__form-div">
                <label className="contact__form-tag">Name</label>
                <input
                    type="text"
                    name="name"
                    className="contact__form-input"
                    placeholder="Insert your name"
                    required
                />
              </div>

              <div className="contact__form-div">
                <label className="contact__form-tag">Email</label>
                <input
                    type="email"
                    name="email"
                    className="contact__form-input"
                    placeholder="Insert your email"
                    required
                />
              </div>

              <div className="contact__form-div contact__form-area">
                <label className="contact__form-tag">Message</label>
                <textarea
                    name="project"
                    cols="30"
                    rows="10"
                    className="contact__form-input"
                    placeholder="Tell us what you need and your preferred date"
                    required
                ></textarea>
              </div>

              <motion.button
                type="submit"
                className="button button--flex"
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.97 }}
              >
                Send Request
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
              </motion.button>
            </form>
          </div>
        </div>
      </motion.section>
  );
};

export default Contact;
