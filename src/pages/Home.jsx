import UploadArea from "../components/upload/UploadArea";
import ConceptList from "../components/list/ConceptList";
import { useState } from "react";

function Home() {
  const [concepts, setConcepts] = useState([]);

  return (
    <>
      <UploadArea onAdd={setConcepts} />
      <ConceptList concepts={concepts} />
    </>
  );
}

export default Home;
