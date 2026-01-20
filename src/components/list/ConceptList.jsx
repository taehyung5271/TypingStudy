import ConceptItem from "./ConceptItem";

function ConceptList({ concepts }) {
  return (
    <div>
      {concepts.map(concept => (
        <ConceptItem key={concept.id} concept={concept} />
      ))}
    </div>
  );
}

export default ConceptList;
