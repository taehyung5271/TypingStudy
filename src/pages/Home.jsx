import UploadArea from "../components/upload/UploadArea";
import ConceptList from "../components/list/ConceptList";
import { useConcepts } from "../context/ConceptContext";

function Home() {
  const { concepts } = useConcepts();

  return (
    <>
      <UploadArea />
      <ConceptList concepts={concepts} />
    </>
  );
}

export default Home;
