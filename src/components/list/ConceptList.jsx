import { Link } from "react-router-dom";
import { concepts } from "../data/concepts";

function ConceptListPage() {
  return (
    <ul>
      {concepts.map((concept) => (
        <li key={concept.id}>
          <Link to={`/typing/${concept.id}`}>
            {concept.title}
          </Link>
        </li>
      ))}
    </ul>
  );
}

export default ConceptListPage;
