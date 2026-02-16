import React from "react";

// 👇 Importa las imágenes igual que hiciste en Footer y Banner
import consumibles from "/img/CONSUMIBLES.jpg";
import lanzamientos from "/img/CATEGORIA-NUEVOS-LANZAMIENTOS.jpg";
import extractores from "/img/CATEGORIA-EXTRACTORES-PALANCAS.jpg";

export default function Productos() {
  return (
    <section className="productos">
      <h2>NUESTROS PRODUCTOS</h2>
      <div className="productos-grid">
        
        <div className="producto-card">
          <img src={consumibles} alt="Consumibles y Aditamentos" />
          <h3>CONSUMIBLES Y ADITAMENTOS</h3>
          <p>
            Cotiza consumibles y más, envíos a todo destino.  
            Tienda en Lima - Perú.  
            Arandelas, filtros de aspiradora lijadora, lijas y tacos, desabollado en frío.
          </p>
          <button>Ver productos</button>
        </div>

        <div className="producto-card">
          <img src={lanzamientos} alt="Nuevos productos de lanzamiento" />
          <h3>NUEVOS PRODUCTOS DE LANZAMIENTO</h3>
          <p>
            Cotiza productos nuevos, envíos a todo destino.  
            Tienda en Lima - Perú.  
            Expansores neumáticos, inalámbricos y convencionales.  
            Modelos portátiles, complementarios y profesionales.
          </p>
          <button>Ver productos</button>
        </div>

        <div className="producto-card">
          <img src={extractores} alt="Extractores y Palancas" />
          <h3>EXTRACTORES Y PALANCAS</h3>
          <p>
            Cotiza extractores y palancas, envíos a todo destino.  
            Tienda en Lima - Perú.  
            Herramientas especializadas para extracción, alineación y corrección de carrocería.  
            Fuerza, control y precisión en cada aplicación.
          </p>
          <button>Ver productos</button>
        </div>

      </div>
    </section>
  );
}
