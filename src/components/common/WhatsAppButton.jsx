import React from 'react';
import './whatsappButton.css';
import { useSiteContent } from '../../context/SiteContentContext';

const WhatsAppButton = () => {
    const { contact } = useSiteContent();
    const message = "Hello Smiles Dental Clinic, I would like to book a dental appointment.";

    return (
        <a
            href={`https://wa.me/${contact.whatsapp}?text=${encodeURIComponent(message)}`}
            className="whatsapp-float"
            target="_blank"
            rel="noopener noreferrer"
        >
            <i className="bx bxl-whatsapp whatsapp-icon"></i>
        </a>
    );
};

export default WhatsAppButton;
