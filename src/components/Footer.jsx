import React from "react";
import { Link } from "react-router-dom";
import logo from "/img/alimarlogo.png";
import { FaFacebook, FaInstagram, FaWhatsapp } from "react-icons/fa";

export default function Footer() {
  return (
    <footer>
      <div className="footer-container">
        
        <div className="footer-logo">
          <Link to="/">
            <img src={logo} alt="Corporación Alimar" />
          </Link>
          <p>
            Equipos automotrices de calidad, soporte técnico y envíos
            internacionales.
          </p>
        </div>

        
        <nav className="footer-nav">
          <Link to="/">Inicio</Link>
          <Link to="/tienda">Tienda</Link>
          <Link to="/nosotros">Nosotros</Link>
          <Link to="/contacto">Contacto</Link>
        </nav>

        
        <div className="footer-social">
          <a href="https://facebook.com" target="_blank" rel="noreferrer">
            <FaFacebook /> Facebook
          </a>
          <a href="https://instagram.com" target="_blank" rel="noreferrer">
            <FaInstagram /> Instagram
          </a>
          <a href="https://wa.me/51999999999" target="_blank" rel="noreferrer">
            <FaWhatsapp /> WhatsApp
          </a>
        </div>
      </div>

      
      <div className="footer-bottom">
        <p>© 2026 Corporación Alimar. Todos los derechos reservados.</p>
      </div>
    </footer>
  );
}
