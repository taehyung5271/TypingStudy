function TypingInput({ value, onChange }) {
  return (
    <input
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder="여기에 타이핑..."
    />
  );
}

export default TypingInput;
