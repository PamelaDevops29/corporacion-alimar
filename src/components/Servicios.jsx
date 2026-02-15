import React from "react";
import { FaTools, FaGlobe, FaHeadset } from "react-icons/fa";

export default function Servicios() {
  return (
    <section className="servicios">
      <div className="servicio-card">
        <FaTools className="servicio-icon" />
        <h3>Equipos Profesionales</h3>
        <p>Calidad garantizada en equipos automotrices certificados.</p>
      </div>

      <div className="servicio-card">
        <FaGlobe className="servicio-icon" />
        <h3>Envíos Internacionales</h3>
        <p>Despachamos a todo el Perú con operadores confiables.</p>
      </div>

      <div className="servicio-card">
        <FaHeadset className="servicio-icon" />
        <h3>Soporte Técnico</h3>
        <p>Brindamos asesoría antes y después de la compra.</p>
      </div>
    </section>
  );
}
