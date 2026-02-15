import React from "react";
import Footer from "../components/Footer";

export default function Contacto() {
  return (
    <main className="contacto">
      <h2>Contáctanos</h2>
      

      <div className="contacto-layout">
        
        <div className="contacto-mapas">
          <div className="mapa-card">
  <h3>Tienda en Perú</h3>
  <iframe
    src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d15618.326123405503!2d-77.016271!3d-11.864538!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x9105d1c381e280ab%3A0xd932c2372176176f!2sCorporaci%C3%B3n%20Alimar!5e0!3m2!1ses-419!2spe!4v1771190718305!5m2!1ses-419!2spe"
    width="100%"
    height="250"
    style={{ border: 0 }}
    allowFullScreen=""
    loading="lazy"
    referrerPolicy="no-referrer-when-downgrade"
    title="Mapa Perú"
  ></iframe>
  <button
    onClick={() =>
      window.open("https://maps.google.com?q=Corporacion+Alimar+Peru")
    }
  >
    Ver en Maps
  </button>
</div>


          <div className="mapa-card">
  <h3>Tienda en México</h3>
  <iframe
    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3393.8780492954743!2d-106.45232019999999!3d31.719226100000004!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x86e75f0009ab44fb%3A0xc1bf2e31fe617f13!2sButty%20Shop%20Carrocer%C3%ADa%20y%20Pintura!5e0!3m2!1ses-419!2spe!4v1771190930906!5m2!1ses-419!2spe"
    width="100%"
    height="250"
    style={{ border: 0 }}
    allowFullScreen=""
    loading="lazy"
    referrerPolicy="no-referrer-when-downgrade"
    title="Mapa México"
  ></iframe>
  <button
    onClick={() =>
      window.open("https://maps.google.com?q=Butty+Shop+Carroceria+y+Pintura")
    }
  >
    Ver en Maps
  </button>
</div>

        </div>

        
        <div className="contacto-form">
          <h3>Envíanos un mensaje</h3>
          <form>
            <input type="text" placeholder="Tu nombre" required />
            <input type="email" placeholder="Tu correo electrónico" required />
            <input type="tel" placeholder="Tu teléfono" />
            <input type="text" placeholder="Tu país" />
            <textarea placeholder="Tu mensaje (opcional)" rows="4"></textarea>
            <button type="submit">Enviar</button>
          </form>
        </div>
      </div>

      
    </main>
  );
}
