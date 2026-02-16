import React from "react";

const products = [
  { id: 1, name: "Desabollador inalámbrico 4 en 1", price: "$250", img: "/img/EXTRACTOR-A-PRESION.jpg" },
  { id: 2, name: "Expansor inalámbrico ANKU WELDING", price: "$320", img: "/img/ARANDELA-ESTRELLA.jpg" },
  { id: 3, name: "Expansor neumático premium", price: "$400", img: "/img/HORNO-ELECTRICO-ECOLOGICO-IMPORTADO.jpg" }
];

export default function Products() {
  return (
    <section>
      <h3>Nuestros productos</h3>
      <div style={{ display: "flex", gap: "1rem" }}>
        {products.map((p) => (
          <div key={p.id} style={{ border: "1px solid #ccc", padding: "1rem" }}>
            <img src={p.img} alt={p.name} style={{ width: "150px", height: "auto" }} />
            <h4>{p.name}</h4>
            <p>Precio: {p.price}</p>
            <button>Ver producto</button>
          </div>
        ))}
      </div>
    </section>
  );
}
