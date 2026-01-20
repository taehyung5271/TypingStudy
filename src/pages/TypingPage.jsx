import { useParams, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import TypingText from "../components/typing/TypingText";
import TypingInput from "../components/typing/TypingInput";
import { getTypingStatus, isTypingCompleted } from "../utils/typing";
import { getProgressPercent } from "../utils/typing";

function TypingPage({ concepts, onMemorized }) {
  const { id } = useParams();
  const navigate = useNavigate();

  const concept = concepts.find((c) => c.id === Number(id));

  const [userInput, setUserInput] = useState("");
  const [count, setCount] = useState(concept?.count ?? 0);
  //진행률 표시
  const progress = getProgressPercent(concept.text, userInput);

  if (!concept) {
    return <p>개념을 찾을 수 없습니다.</p>;
  }

  const completed = isTypingCompleted(concept.text, userInput);

  useEffect(() => {
    if (userInput === concept.text && concept.text.length > 0) {
      setCount((prev) => prev + 1);
      setUserInput("");
    }
  }, [userInput, concept.text]);

  const typingStatus = getTypingStatus(concept.text, userInput);

  return (
    <>
      <h1>{concept.title}</h1>
      <p>✍️ 깜지 {count}번째</p>

      {/* 진행률 바 */}
      <div style={{ marginBottom: "8px" }}>
        <div
          style={{
            width: "100%",
            height: "10px",
            background: "#eee",
            borderRadius: "5px",
          }}
        >
          <div
            style={{
              width: `${progress}%`,
              height: "100%",
              background: "#4caf50",
              transition: "width 0.2s",
            }}
          />
        </div>
        <p>📊 진행률 {progress}%</p>
      </div>
      <TypingText typingStatus={typingStatus} />
      <TypingInput value={userInput} onChange={setUserInput} />

      {/* 🔥 항상 보이는 Floating Button */}
      <button
        onClick={() => {
          onMemorized(concept.id);
          navigate("/");
        }}
        style={{
          position: "fixed",
          right: 20,
          bottom: 20,
          fontSize: "20px",
        }}
      >
        ✅ 외웠다
      </button>
    </>
  );
}

export default TypingPage;
