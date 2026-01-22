function TypingInput({ value, onChange, onKeyDown, inputRef }) {
  return (
    <input
      ref={inputRef}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      onKeyDown={onKeyDown}
      style={{
        width: "100%",
        padding: "8px",
        fontSize: "16px",
      }}
    />
  );
}

export default TypingInput;
