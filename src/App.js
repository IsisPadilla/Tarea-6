import { useState } from "react";
import "./App.css";

// Importamos las imágenes locales desde la carpeta src/images/
import veranoImg from "./images/verano.png";
import otonioImg from "./images/otoño.png";
import inviernoImg from "./images/invierno.png";
import primaveraImg from "./images/primavera.png";

function App() {
  // Lista con las estaciones del año
  const estaciones = ["verano", "otoño", "invierno", "primavera"];

  // Colores de fondo para cada estación
  const colores = {
    verano: "#FFD54F",    // amarillo
    otoño: "#FF8A00",     // naranja
    invierno: "#4FC3F7",  // azul
    primavera: "#F48FB1", // rosado
  };

  // Imágenes asociadas a cada estación
  const imagenes = {
    verano: veranoImg,
    otoño: otonioImg,
    invierno: inviernoImg,
    primavera: primaveraImg,
  };

  // Estado actual (índice de la estación)
  const [indice, setIndice] = useState(0);

  // Función para cambiar de estación
  const cambiarEstacion = () => { // Cambia al siguiente índice, volviendo al inicio si es necesario
    setIndice((anterior) => (anterior + 1) % estaciones.length); // Cicla entre 0 y 3
  };

  const estacion = estaciones[indice]; // Estación actual basada en el índice

  return (
    <div
      className="App"
      style={{
        backgroundColor: colores[estacion],
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        transition: "background-color 0.6s ease",
      }}
    >
      {/* Imagen girando */}
      <img
        src={imagenes[estacion]}
        alt={estacion}
        className="App-logo"
      />

      {/* Nombre de la estación */}
      <h1 style={{ color: "white", textTransform: "capitalize" }}>
        {estacion}
      </h1>

      {/* Botón para cambiar de estación */}
      <div className="boton">
        <button
          style={{
            backgroundColor: "white",
            color: "black",
            border: "none",
            borderRadius: "10px",
            padding: "10px 20px",
            fontSize: "1.1rem",
            cursor: "pointer",
          }}
          onClick={cambiarEstacion}
        >
          Cambiar estación
        </button>
      </div>
    </div>
  );
}

export default App;
