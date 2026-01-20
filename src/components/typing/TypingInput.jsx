function TypingInput({ value, onChange }) {
  return (
    <input
      autoFocus
      value={value}
      onChange={(e) => onChange(e.target.value)}
      style={{
        width: "100%",
        fontSize: "16px",
        marginTop: "12px",
        padding: "8px",
      }}
    />
  );
}

export default TypingInput;
