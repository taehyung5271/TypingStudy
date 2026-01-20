import { useState, useEffect } from "react";

function TypingInput({ text, onComplete }) {
  const [userInput, setUserInput] = useState("");
  const [isCompleted, setIsCompleted] = useState(false);

  const correctLength = getCorrectLength(text, userInput);

  useEffect(() => {
    if (correctLength === text.length && !isCompleted) {
      setIsCompleted(true);
      onComplete();
    }
  }, [correctLength, text.length, isCompleted, onComplete]);

  return (
    <div>
      <textarea
        value={userInput}
        onChange={(e) => setUserInput(e.target.value)}
        placeholder="여기에 그대로 입력하세요"
      />

      <p>
        진행도: {correctLength} / {text.length}
      </p>
    </div>
  );
}

export default TypingInput;
