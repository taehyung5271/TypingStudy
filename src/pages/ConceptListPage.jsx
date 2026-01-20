import { useNavigate } from "react-router-dom";
import concepts from "../data/concepts";

function ConceptListPage() {
  const navigate = useNavigate();

  return (
    <div>
      <h1>개념 목록</h1>

      {concepts.map((concept) => (
        <button
          key={concept.id}
          onClick={() => navigate(`/typing/${concept.id}`)}
        >
          {concept.title}
        </button>
      ))}
    </div>
  );
}

export default ConceptListPage;
