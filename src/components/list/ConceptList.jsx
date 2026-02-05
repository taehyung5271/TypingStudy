import ConceptItem from "./ConceptItem";

function ConceptList({ concepts }) {
  return (
    <ul>
      {concepts.map((concept) => (
        <li key={concept.id}>
          <ConceptItem concept={concept} />
        </li>
      ))}
    </ul>
  );
}

export default ConceptList;
