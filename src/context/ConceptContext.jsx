import { createContext, useContext, useState } from "react";
import conceptsData from "../data/concepts"; // Import initial concepts data

const ConceptContext = createContext();

export function ConceptProvider({ children }) {
  const [concepts, setConcepts] = useState(
    conceptsData.map((c) => ({
      ...c,
      memorized: false,
    }))
  );

  const addConcept = (concept) => {
    setConcepts(prev => [...prev, concept]);
  };

  const increaseWriteCount = (id) => {
    setConcepts(prev =>
      prev.map(c =>
        c.id === id ? { ...c, writeCount: c.writeCount + 1 } : c
      )
    );
  };

  const toggleMemorized = (id) => {
    setConcepts(prev =>
      prev.map(c =>
        c.id === id ? { ...c, memorized: !c.memorized } : c
      )
    );
  };

  return (
    <ConceptContext.Provider
      value={{
        concepts,
        addConcept,
        increaseWriteCount,
        toggleMemorized,
      }}
    >
      {children}
    </ConceptContext.Provider>
  );
}

export function useConcepts() {
  return useContext(ConceptContext);
}
