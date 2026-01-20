import { useParams, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import TypingInput from "../components/typing/TypingInput";
import TypingText from "../components/typing/TypingText";
import { getTotalProgress } from "../utils/typing";
import { useRef } from "react";


function TypingPage({ concepts, onMemorized }) {
  const { id } = useParams();
  const navigate = useNavigate();
  //
  const inputRefs = useRef([]);


  const concept = concepts.find((c) => c.id === Number(id));

  if (!concept) {
    return <p>개념을 찾을 수 없습니다.</p>;
  }

  const lines = concept.text.split("\n").map((line) => line.trim());

  // ✅ 줄별 입력 상태
  const [inputs, setInputs] = useState(Array(lines.length).fill(""));

  // 깜지 횟수
  const [count, setCount] = useState(concept?.count ?? 0);

  // 진행률
  const progress = getTotalProgress(lines, inputs);

  const handleInputChange = (index, value) => {
    setInputs((prev) => {
      const next = [...prev];
      next[index] = value;
      return next;
    });
  };

  // ✅ 모든 줄 완료 체크
  useEffect(() => {
    const allCompleted = lines.every((line, i) => inputs[i] === line);

    if (allCompleted && lines.length > 0) {
      setCount((prev) => prev + 1);
      setInputs(Array(lines.length).fill(""));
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

      {/* ✅ 줄 + 입력창 세트 */}
      {lines.map((line, index) => (
        <div key={index} style={{ marginBottom: "16px" }}>
          <TypingText line={line} input={inputs[index]} />

          <TypingInput
            value={inputs[index]}
            onChange={(value) => handleInputChange(index, value)}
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
