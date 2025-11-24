import Editor from "@monaco-editor/react";
import React from "react";

const CodeEditor = ({ value, onChange, language = "json" }) => {
  const handleEditorChange = (value) => {
    onChange(value || "");
  };

  return (
    <div className="monaco-editor-container h-96">
      <Editor
        height="100%"
        language={language}
        value={value}
        onChange={handleEditorChange}
        theme="vs-dark"
        options={{
          minimap: { enabled: false },
          fontSize: 14,
          lineNumbers: "on",
          roundedSelection: false,
          scrollBeyondLastLine: false,
          automaticLayout: true,
          tabSize: 2,
          insertSpaces: true,
          wordWrap: "on",
          formatOnPaste: true,
          formatOnType: true,
        }}
      />
    </div>
  );
};

export default CodeEditor;
