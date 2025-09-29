import { useState } from "react";
import "./App.css";
import Container from "./components/Container";
import Header from "./components/Header";

function App() {
  const [count, setCount] = useState(0);

  return (
    <Container>
      <Header />
    </Container>
  );
}

export default App;
