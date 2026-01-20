function TypingText({ line, input }) {
  return (
    <div style={{ fontSize: "16px", lineHeight: "1.6" }}>
      {line.split("").map((char, idx) => {
        let color = "#000";

        if (idx < input.length) {
          if (char === input[idx]) {
            color = "green";
          } else {
            color = "red";
          }
        }

        return (
          <span key={idx} style={{ color }}>
            {char}
          </span>
        );
      })}
    </div>
  );
}

export default TypingText;
