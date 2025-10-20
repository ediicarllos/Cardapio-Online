import { useState } from "react";
import "./App.css";
import ImgRestaurante from "./assets/restaurante.png";
import Cards from "./components/Cards";
import Navegacao from "./components/Navegacao";
import { Analytics } from "@vercel/analytics/react"

function App() {
  const [categoriaSelecionada, setCategoriaSelecionada] = useState(0);

  return (
    <>
      <Analytics />
      <div className="container">
        <div className="banner">
          <img src={ImgRestaurante} alt="Imagem do Hashtaurante" />
        </div>

        <Navegacao
          categoriaSelecionada={categoriaSelecionada}
          setCategoriaSelecionada={setCategoriaSelecionada}
        />

        <Cards categoriaSelecionada={categoriaSelecionada} />
      </div>
    </>
  );
}

export default App;
