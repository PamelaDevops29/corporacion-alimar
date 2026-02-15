import React from "react";
import { Link } from "react-router-dom";
import logo from "/img/alimarlogo.png";

export default function Header() {
  return (
    <header>
      <div className="logo">
        <Link to="/">
          <img src={logo} alt="Corporación Alimar" />
        </Link>
      </div>
      <nav>
        <Link to="/">Inicio</Link>
        <Link to="/tienda">Tienda</Link>
        <Link to="/nosotros">Nosotros</Link>
        <Link to="/contacto">Contacto</Link>
      </nav>
    </header>
  );
}
