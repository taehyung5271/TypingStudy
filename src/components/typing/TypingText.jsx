function TypingText({ text, correctLength }) {
  return (
    <p style={{ whiteSpace: "pre-wrap", fontFamily: "monospace" }}>
      {text.split("").map((char, index) => {
        let style = {};

        if (index < correctLength) {
          // 이미 맞게 입력한 글자
          style.color = "green";
        } else if (index === correctLength) {
          // 현재 입력해야 할 위치
          style.backgroundColor = "#cce5ff";
        } else {
          // 아직 입력 안 한 글자
          style.color = "#999";
        }

        return (
          <span key={index} style={style}>
            {char}
          </span>
        );
      })}
    </p>
  );
}

export default TypingText;
