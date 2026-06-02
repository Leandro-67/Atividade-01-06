import React, { useState } from "react";

export default function Post({ titulo, legenda, imagem }) {
  const [curtidas, setCurtidas] = useState(0);
  const [compartilhamentos, setCompartilhamentos] = useState(0);
  const [favorito, setFavorito] = useState(false);

  return (
    <div
      style={{
        width: "400px",
        margin: "30px auto",
        padding: "20px",
        border: "1px solid #ccc",
        borderRadius: "10px",
        textAlign: "center",
        boxShadow: "0 0 10px rgba(0,0,0,0.2)",
      }}
    >
      <img
        src={imagem}
        alt={titulo}
        style={{
          width: "100%",
          borderRadius: "10px",
        }}
      />

      <h2>{titulo}</h2>

      <p>{legenda}</p>

      <p><strong>Curtidas:</strong> {curtidas}</p>

      <p>
        <strong>Compartilhamentos:</strong> {compartilhamentos}
      </p>

      <p>
        <strong>Status:</strong>{" "}
        {favorito ? "Favoritado ❤️" : "Não Favoritado 🤍"}
      </p>

      <button onClick={() => setCurtidas(curtidas + 1)}>
        Curtir
      </button>

      <button
        onClick={() =>
          curtidas > 0 && setCurtidas(curtidas - 1)
        }
        style={{ marginLeft: "5px" }}
      >
        Descurtir
      </button>

      <button
        onClick={() =>
          setCompartilhamentos(compartilhamentos + 1)
        }
        style={{ marginLeft: "5px" }}
      >
        Compartilhar
      </button>

      <button
        onClick={() => setFavorito(!favorito)}
        style={{ marginLeft: "5px" }}
      >
        Favoritar
      </button>
    </div>
  );
}