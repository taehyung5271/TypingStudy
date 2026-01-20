import { useParams } from "react-router-dom";
import { useConcepts } from "../context/ConceptContext";
import { useState } from "react";

function TypingPage() {
  const { id } = useParams();
  const { concepts } = useConcepts();

  const concept = concepts.find(c => c.id === Number(id));

  if (!concept) {
    return <p>개념을 불러오는 중입니다...</p>;
  }

  return (
    <>
      <h1>{concept.title}</h1>
      <p>{concept.tag}</p>
      <pre>{concept.text}</pre>
    </>
  );
}

export default TypingPage;
