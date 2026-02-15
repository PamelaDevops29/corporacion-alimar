import React from "react";
import Footer from "../components/Footer";

export default function Nosotros() {
  return (
    <main className="nosotros">
      <h2>¿Quiénes Somos?</h2>
      <p className="nosotros-subtitle">
        Conoce más sobre nuestra historia, misión y visión.
      </p>

      <section className="nosotros-info">
        <div className="nosotros-block">
          <p>
            Corporación Alimar es una empresa dedicada a la comercialización de
            maquinaria automotriz de alta calidad para talleres, concesionarios
            y profesionales del sector mecánico en toda Latinoamérica.
          </p>
        </div>

        <div className="nosotros-block">
          <h3>Visión</h3>
          <p>
            Ser reconocidos como líderes en la distribución de maquinaria
            automotriz en América Latina, ofreciendo soluciones tecnológicas
            innovadoras que impulsen la eficiencia del sector automotor.
          </p>
        </div>

        <div className="nosotros-block">
          <h3>Misión</h3>
          <p>
            Brindar a nuestros clientes herramientas y equipos automotrices de
            la más alta calidad, con un servicio excepcional y compromiso con el
            crecimiento técnico de nuestros aliados comerciales.
          </p>
        </div>

        <div className="nosotros-block">
          <p>
            Corporación Alimar es líder en equipos automotrices, ofreciendo
            calidad y confianza para tu taller con envíos nacionales e
            internacionales.
          </p>
        </div>
      </section>
    </main>
  );
}
