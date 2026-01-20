import { useParams } from "react-router-dom";
import { useState } from "react";
import concepts from "../data/concepts";
import TypingText from "../components/typing/TypingText";
import TypingInput from "../components/typing/TypingInput";
import { getTypingStatus, isTypingCompleted } from "../utils/typing";

function TypingPage() {
  const { id } = useParams();
  const concept = concepts.find(
    (item) => item.id === Number(id)
  );

  const [userInput, setUserInput] = useState("");

  // ⛑ 방어 코드 (아주 중요)
  if (!concept) {
    return <p>개념을 찾을 수 없습니다.</p>;
  }

  const typingStatus = getTypingStatus(concept.text, userInput);
  const completed = isTypingCompleted(concept.text, userInput);

  return (
    <>
      <h1>{concept.title}</h1>

      <TypingText typingStatus={typingStatus} />

      <TypingInput value={userInput} onChange={setUserInput} />

      {completed && <p>🎉 한 번 완료!</p>}
    </>
  );
}

export default TypingPage;
