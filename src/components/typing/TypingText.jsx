function TypingText({ typingStatus }) {
  return (
    <p>
      {typingStatus.map((item, index) => (
        <span
          key={index}
          style={{
            color:
              item.status === "correct"
                ? "green"
                : item.status === "wrong"
                ? "red"
                : "#999",
          }}
        >
          {item.char}
        </span>
      ))}
    </p>
  );
}

export default TypingText;
