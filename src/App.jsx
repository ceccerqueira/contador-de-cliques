import { useState } from "react";
import Contador from "./Contador";
import "./App.css"

export default function App() {
  const [valor, setValor] = useState(0);

  return (
    <>
      <Contador valorQueSoma={valor} />
    </>
  );
}
