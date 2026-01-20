import { useParams } from "react-router-dom";
import { useConcepts } from "../context/ConceptContext";

function TypingPage() {
  const { id } = useParams();
  const { concepts, increaseWriteCount, toggleMemorized } = useConcepts();

  const concept = concepts.find((c) => c.id === Number(id));

  if (!concept) return <p>개념을 찾을 수 없습니다</p>;

  return (
    <div>
      <h2>{concept.title}</h2>
      <p>{concept.text}</p>
      <TypingInput
        text={concept.text}
        onComplete={() => increaseWriteCount(concept.id)}
      />

      <button onClick={() => increaseWriteCount(concept.id)}>깜지 완료</button>

      <button onClick={() => toggleMemorized(concept.id)}>외웠다 ✔</button>
    </div>
  );
}

export default TypingPage;
