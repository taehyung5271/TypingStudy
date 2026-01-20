function TypingInput({ value, onChange }) {
  return (
    <textarea
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder="그대로 입력하세요"
    />
  );
}
export default TypingInput;