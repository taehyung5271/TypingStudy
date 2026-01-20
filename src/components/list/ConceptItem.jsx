import { useNavigate } from "react-router-dom";

function ConceptItem({ concept }) {
  const navigate = useNavigate();

  return (
    <div onClick={() => navigate(`/typing/${concept.id}`)}>
      <h3>{concept.title}</h3>
      <span>{concept.tag}</span>
    </div>
  );
}

export default ConceptItem;
