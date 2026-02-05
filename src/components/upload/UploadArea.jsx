import { useState, useRef } from "react";

function UploadArea({ onFileUpload }) {
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef(null); 

  const processFiles = (files) => {
    const txtFiles = Array.from(files).filter(file => file.name.endsWith(".txt"));

    if (txtFiles.length === 0) {
      alert("텍스트 파일만 올려주세요.");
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
    processFiles(e.dataTransfer.files);
  };

  const handleAreaClick = () => {
    fileInputRef.current.click(); 
  };

  const handleFileInputChange = (e) => {
    if (e.target.files.length > 0) {
      processFiles(e.target.files);
      e.target.value = null; 
    }
  };

  return (
    <div
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
      onClick={handleAreaClick} 
      style={{
        border: `2px dashed ${isDragging ? "blue" : "gray"}`,
        padding: "20px",
        textAlign: "center",
        cursor: "pointer",
        minHeight: "100px",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <p>Drag and drop .txt files here or click to select</p>
      <input
        type="file"
        accept=".txt"
        multiple
        ref={fileInputRef}
        onChange={handleFileInputChange}
        style={{ display: "none" }} 
      />
    </div>
  );
}

export default UploadArea;

