import { useParams } from "react-router-dom";

function TypingPage() {
  const { id } = useParams();

  return (
    <div>
      <h2>타자 연습</h2>
      <p>개념 ID: {id}</p>

      {/* 나중에 여기 */}
      {/* <TypingText /> */}
      {/* <TypingInput /> */}
      {/* <MemorizedButton /> */}
    </div>
  );
}

export default TypingPage;
