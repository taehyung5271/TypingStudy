import { useNavigate } from "react-router-dom";

function ConceptItem({ concept }) {
  const navigate = useNavigate();

  const itemStyle = {
    padding: "10px",
    margin: "5px 0",
    border: "1px solid #ddd",
    borderRadius: "5px",
    cursor: "pointer",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: concept.memorized ? "#e6ffe6" : "white", 
  };

  return (
    <div style={itemStyle} onClick={() => navigate(`/typing/${concept.id}`)}>
      <h3>{concept.title}</h3>
      {concept.memorized && <span style={{ fontSize: "1.5em" }}>✅</span>}
    </div>
  );
}

export default ConceptItem;
