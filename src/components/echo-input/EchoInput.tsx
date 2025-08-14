import React, { useState } from "react";

function EchoInput() {
  const [text, setText] = useState("");
  const [output, setOutput] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setText(e.target.value);
  };

  const handleSumbit = (e: React.FormEvent) => {
    e.preventDefault();
    setOutput(text);
  };

  return (
    <form onSubmit={handleSumbit}>
      <input
        type="text"
        placeholder="something..."
        value={text}
        onChange={handleChange}
        data-testid="input"
      />
      <button type="submit" data-testid="submit-btn">
        Show
      </button>
      <p data-testid="output">{output}</p>
    </form>
  );
}

export default EchoInput;
