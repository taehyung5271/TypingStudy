import { Link } from "react-router-dom";

function ConceptListPage({ concepts }) {
  return (
    <ul>
      {concepts.map((concept) => (
        <li
          key={concept.id}
          style={{
            color: concept.memorized ? "#aaa" : "#000",
            textDecoration: concept.memorized
              ? "line-through"
              : "none",
          }}
        >
          <Link to={`/typing/${concept.id}`}>
            {concept.title}
          </Link>
          {concept.memorized && " ✅"}
        </li>
      ))}
    </ul>
  );
}

export default ConceptListPage;
