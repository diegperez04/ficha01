import { useState } from "react";

function ActividadDos() {
  const [visible, setVisible] = useState(false);
  return (
    <div>
      <button onClick={() => setVisible(!visible)}>
        {visible ? "Ocultar info" : "Mostrar info"}
      </button>
      {visible && <h1>Hola Mundo</h1>}
    </div>
  );
}

export default ActividadDos;
