import { Routes, Route } from "react-router-dom";
import { useState } from "react";
import conceptsData from "./data/concepts";
import ConceptListPage from "./pages/ConceptListPage";
import TypingPage from "./pages/TypingPage";

function App() {
  const [concepts, setConcepts] = useState(
    conceptsData.map((c) => ({
      ...c,
      memorized: false, // 🔥 추가
    }))
  );

  const markAsMemorized = (id) => {
    setConcepts((prev) =>
      prev.map((c) =>
        c.id === id ? { ...c, memorized: true } : c
      )
    );
  };

  return (
    <Routes>
      <Route
        path="/"
        element={<ConceptListPage concepts={concepts} />}
      />
      <Route
        path="/typing/:id"
        element={
          <TypingPage
            concepts={concepts}
            onMemorized={markAsMemorized}
          />
        }
      />
    </Routes>
  );
}

export default App;
