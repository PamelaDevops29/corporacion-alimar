import React from "react";

// 👇 Importa las imágenes igual que en Footer, Banner y Productos
import extractor from "/img/EXTRACTOR-A-PRESION.jpg";
import arandela from "/img/ARANDELA-ESTRELLA.jpg";
import horno from "/img/HORNO-ELECTRICO-ECOLOGICO-IMPORTADO.jpg";

export default function Tienda() {
  return (
    <section className="tienda">
      <h2>NUESTROS PRODUCTOS</h2>
      <div className="tienda-grid">

        <div className="tienda-card">
          <img src={extractor} alt="Extractor a presión" />
          <h3>Extractor a presión</h3>
          <p>
            Herramienta especializada para extracción y reparación automotriz.  
            Fuerza y precisión en cada aplicación.
          </p>
          <button>Cotizar</button>
        </div>

        <div className="tienda-card">
          <img src={arandela} alt="Arandela estrella" />
          <h3>Arandela estrella</h3>
          <p>
            Consumible automotriz de alta calidad.  
            Disponible con entrega inmediata y envíos a todo el país.
          </p>
          <button>Cotizar</button>
        </div>

        <div className="tienda-card">
          <img src={horno} alt="Horno eléctrico ecológico" />
          <h3>Horno eléctrico ecológico</h3>
          <p>
            Innovación en equipos automotrices.  
            Eficiencia energética y diseño ecológico para talleres modernos.
          </p>
          <button>Cotizar</button>
        </div>

      </div>
    </section>
  );
}
