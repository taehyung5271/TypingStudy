import { useParams, useNavigate } from "react-router-dom";
import { useState, useEffect, useRef } from "react";
import TypingInput from "../components/typing/TypingInput";
import TypingText from "../components/typing/TypingText";
import { getTotalProgress } from "../utils/typing";

function TypingPage({ concepts, onMemorized }) {
  const { id } = useParams();
  const navigate = useNavigate();

  const inputRefs = useRef([]); // ✅ 추가

  const concept = concepts.find((c) => c.id === Number(id));

  if (!concept) {
    return <p>개념을 찾을 수 없습니다.</p>;
  }

  const lines = concept.text.split("\n").map((line) => line.trim());

  const [inputs, setInputs] = useState(Array(lines.length).fill(""));
  const [count, setCount] = useState(concept?.count ?? 0);

  const progress = getTotalProgress(lines, inputs);

  const handleInputChange = (index, value) => {
    setInputs((prev) => {
      const next = [...prev];
      next[index] = value;
      return next;
    });
  };

  // ✅ Enter 키 처리
  const handleKeyDown = (e, index) => {
    if (e.key !== "Enter") return;

    // 현재 줄이 정확히 맞았을 때만
    if (inputs[index] === lines[index]) {
      const nextInput = inputRefs.current[index + 1];
      if (nextInput) {
        nextInput.focus();
      }
    }
  };

  // ✅ 모든 줄 완료 시 깜지 +1 & 리셋
  useEffect(() => {
    const allCompleted = lines.every((line, i) => inputs[i] === line);

    if (allCompleted && lines.length > 0) {
      setCount((prev) => prev + 1);
      setInputs(Array(lines.length).fill(""));

      // 첫 줄로 포커스
      setTimeout(() => {
        inputRefs.current[0]?.focus();
      }, 0);
    }
  }, [inputs, lines]);

  return (
    <>
      <h1>{concept.title}</h1>
      <p>✍️ 깜지 {count}번째</p>

      {/* 진행률 바 */}
      <div style={{ marginBottom: "12px" }}>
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

      {/* 줄 + 입력 */}
      {lines.map((line, index) => (
        <div key={index} style={{ marginBottom: "16px" }}>
          <TypingText line={line} input={inputs[index]} />

          <TypingInput
            value={inputs[index]}
            onChange={(value) => handleInputChange(index, value)}
            onKeyDown={(e) => handleKeyDown(e, index)}
            inputRef={(el) => (inputRefs.current[index] = el)}
          />
        </div>
      ))}

      {/* Floating Button */}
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
