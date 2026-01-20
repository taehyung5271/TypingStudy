import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import TypingPage from "./pages/TypingPage";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/typing/:id" element={<TypingPage />} />
    </Routes>
  );
}

export default App;
