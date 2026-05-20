import { useState, useEffect } from "react";

function App() {
  // Estados
  const [pokemon, setPokemon] = useState(null);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);

  // Función que carga un Pokémon aleatorio
  const cargarPokemon = async () => {
    // Resetea estados
    setCargando(true);
    setError(null);

    try {
      // Genera un ID aleatorio entre 1 y 1010
      const id = Math.floor(Math.random() * 1010) + 1;

      // Petición a la API
      const res = await fetch(
        `https://pokeapi.co/api/v2/pokemon/${id}`
      );

      // Verifica si la respuesta fue correcta
      if (!res.ok) {
        throw new Error("No se pudo cargar el Pokémon");
      }

      // Convierte la respuesta a JSON
      const data = await res.json();

      // Guarda el Pokémon en el estado
      setPokemon(data);
    } catch (err) {
      // Guarda el error
      setError(err.message);
    } finally {
      // Finaliza la carga
      setCargando(false);
    }
  };

  // Cargar un Pokémon automáticamente al iniciar
  useEffect(() => {
    cargarPokemon();
  }, []);

  return (
  <div
    style={{
      padding: "20px",
      fontFamily: "Arial",
      textAlign: "center",
      backgroundColor: "#f5f5f5",
      minHeight: "100vh",
      color: "black", // ← Letras negras
    }}
  >
    <h1 style={{ color: "black" }}>
      Pokémon Aleatorio
    </h1>

    <button
      onClick={cargarPokemon}
      style={{
        padding: "10px 20px",
        border: "none",
        borderRadius: "10px",
        backgroundColor: "#ff0000",
        color: "white",
        fontSize: "16px",
        cursor: "pointer",
        marginBottom: "20px",
      }}
    >
      Otro Pokémon
    </button>

    {cargando && <p style={{ color: "black" }}>Cargando...</p>}

    {error && <p style={{ color: "red" }}>Error: {error}</p>}

    {pokemon && !cargando && (
      <div
        style={{
          backgroundColor: "white",
          width: "300px",
          margin: "0 auto",
          padding: "20px",
          borderRadius: "15px",
          boxShadow: "0px 4px 10px rgba(0,0,0,0.2)",
          color: "black", // ← Letras negras dentro de la tarjeta
        }}
      >
        <img
          src={pokemon.sprites.front_default}
          alt={pokemon.name}
          style={{ width: "150px" }}
        />

        <h2
          style={{
            textTransform: "capitalize",
            color: "black",
            fontWeight: "bold",
            fontSize: "28px",
          }}
        >
          {pokemon.name}
        </h2>

        <p>
          <strong>Tipo(s):</strong>{" "}
          {pokemon.types.map((t) => t.type.name).join(", ")}
        </p>

        <p>
          <strong>Altura:</strong> {pokemon.height / 10} m
        </p>

        <p>
          <strong>Peso:</strong> {pokemon.weight / 10} kg
        </p>
      </div>
    )}
  </div>
);
}

export default App;