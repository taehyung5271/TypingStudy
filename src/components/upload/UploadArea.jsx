import { useState } from "react";

function UploadArea({ onFileUpload }) {
  const [isDragging, setIsDragging] = useState(false);

  const handleDragOver = (e) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);

    const files = Array.from(e.dataTransfer.files);
    const txtFiles = files.filter(file => file.name.endsWith(".txt"));

    if (txtFiles.length === 0) {
      alert("Please drop .txt files only.");
      return;
    }

    txtFiles.forEach(file => {
      const reader = new FileReader();
      reader.onload = (event) => {
        const fileContent = event.target.result;
        onFileUpload({ name: file.name, content: fileContent });
      };
      reader.readAsText(file);
    });
  };

  return (
    <div
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
      style={{
        border: `2px dashed ${isDragging ? "blue" : "gray"}`,
        padding: "20px",
        textAlign: "center",
        cursor: "pointer",
        minHeight: "100px",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <p>Drag and drop .txt files here</p>
    </div>
  );
}

export default UploadArea;

