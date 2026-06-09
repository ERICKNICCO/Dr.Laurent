import React from "react";
import { motion } from "framer-motion";
import { useSiteContent } from "../../context/SiteContentContext";

const socialContainer = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12, delayChildren: 0.6 } },
};

const socialItem = {
  hidden: { opacity: 0, x: -20 },
  show: { opacity: 1, x: 0, transition: { duration: 0.4 } },
};

const Social = () => {
  const { contact } = useSiteContent();

  return (
    <motion.div
      className="home__social"
      variants={socialContainer}
      initial="hidden"
      animate="show"
    >
      <motion.a
        href={contact.instagram}
        className="home__social-icon"
        target="__blank"
        variants={socialItem}
        whileHover={{ scale: 1.25, y: -2 }}
      >
        <i class="uil uil-instagram"></i>
      </motion.a>

      <motion.a
        href={contact.facebook}
        className="home__social-icon"
        target="__blank"
        variants={socialItem}
        whileHover={{ scale: 1.25, y: -2 }}
      >
        <i class="uil uil-facebook-f"></i>
      </motion.a>

      <motion.a
        href={`https://wa.me/${contact.whatsapp}`}
        className="home__social-icon"
        target="__blank"
        variants={socialItem}
        whileHover={{ scale: 1.25, y: -2 }}
      >
        <i class="uil uil-whatsapp"></i>
      </motion.a>
    </motion.div>
  );
};

export default Social;
