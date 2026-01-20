import { useConcepts } from "../../context/ConceptContext";

function UploadArea() {
  const { addConcept } = useConcepts();

  const handleUpload = () => {
    addConcept({
      id: Date.now(),
      title: "useEffect란?",
      text: "useEffect는...",
      tag: "frontend",
      memorized: false,
      writeCount: 0,
    });
  };

  return <button onClick={handleUpload}>개념 추가</button>;
}

export default UploadArea;
