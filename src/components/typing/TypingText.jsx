function TypingText({ lines, currentLine, userInput }) {
  return (
    <div>
      {lines.map((line, index) => {
        const isActive = index === currentLine;
        const isCompleted = index < currentLine;

        return (
          <div
            key={index}
            style={{
              padding: "4px 0",
              color: isCompleted ? "#999" : "#000",
              fontWeight: isActive ? "bold" : "normal",
            }}
          >
            {line}
          </div>
        );
      })}
    </div>
  );
}

export default TypingText;
