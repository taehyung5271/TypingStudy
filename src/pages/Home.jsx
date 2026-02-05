import { useNavigate } from "react-router-dom";
import UploadArea from "../components/upload/UploadArea";
import ConceptList from "../components/list/ConceptList";
import { useConcepts } from "../context/ConceptContext";

function Home() {
  const { concepts, addConcept } = useConcepts();
  const navigate = useNavigate();

  const handleFileUpload = ({ name, content }) => {
    const newConcept = {
      id: Date.now(),
      title: name.replace(".txt", ""), // Remove .txt extension for display
      category: "uploaded",
      text: content,
      memorized: false,
      writeCount: 0,
    };
    addConcept(newConcept);
  };

  const handleConceptClick = (id) => {
    navigate(`/typing/${id}`);
  };

  return (
    <>
      <UploadArea onFileUpload={handleFileUpload} />
      <h2>Uploaded Texts for Typing Practice</h2>
      <ConceptList concepts={concepts} onConceptClick={handleConceptClick} />
    </>
  );
}

export default Home;
