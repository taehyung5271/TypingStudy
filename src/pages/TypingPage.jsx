import { useParams, useNavigate } from "react-router-dom";
import { useState, useEffect, useRef } from "react";
import TypingInput from "../components/typing/TypingInput";
import TypingText from "../components/typing/TypingText";
import { getTotalProgress } from "../utils/typing";
import { useConcepts } from "../context/ConceptContext"; 

function TypingPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { concepts, toggleMemorized } = useConcepts(); 

  const inputRefs = useRef([]);

  const concept = concepts.find((c) => c.id === Number(id));

  if (!concept) {
    return <p>개념을 찾을 수 없습니다.</p>;
  }

  const lines = concept.text.split("\n").map((line) => line.trim()).filter(line => line !== '');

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

  const handleKeyDown = (e, index) => {
    if (e.key !== "Enter") return;

    if (inputs[index] === lines[index]) {
      const nextInput = inputRefs.current[index + 1];
      if (nextInput) {
        nextInput.focus();
      }
    }
  };

  useEffect(() => {
    const allCompleted = lines.every((line, i) => inputs[i] === line);

    if (allCompleted && lines.length > 0) {
      setCount((prev) => prev + 1);
      setInputs(Array(lines.length).fill(""));

      setTimeout(() => {
        inputRefs.current[0]?.focus();
      }, 0);
    }
  }, [inputs, lines]);

  return (
    <div style={{ padding: "20px" }}> {/* Added padding to the main container */}
      <h1>{concept.title}</h1>
      <p style={{ marginBottom: "20px" }}>✍️ 깜지 {count}번째</p> {/* Added margin-bottom */}

      <div style={{ marginBottom: "20px" }}> {/* Increased margin-bottom */}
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
        <p style={{ marginTop: "10px" }}>📊 진행률 {progress}%</p> {/* Added margin-top */}
      </div>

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

      <button
        onClick={() => {
          toggleMemorized(concept.id); 
          navigate("/");
        }}
        style={{
          position: "fixed",
          right: 20,
          bottom: 20,
          fontSize: "20px",
          padding: "10px 15px", 
          borderRadius: "5px", 
          border: "none", 
          backgroundColor: "#4caf50", 
          color: "white",
          cursor: "pointer", 
        }}
      >
        ✅ 외웠다
      </button>
    </div>
  );
}

export default TypingPage;
