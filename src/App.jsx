import { BrowserRouter, Routes, Route } from "react-router-dom";
import ConceptListPage from "./pages/ConceptListPage";
import TypingPage from "./pages/TypingPage";

function App() {
  return (
      <Routes>
        <Route path="/" element={<ConceptListPage />} />
        <Route path="/typing/:id" element={<TypingPage />} />
      </Routes>
  );
}

export default App;
