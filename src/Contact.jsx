import { useState, useCallback } from "react";

export default function Contact() {
  const [name, setName] = useState("");

  const handleClick = useCallback(() => {
    alert(name);
  }, [name]);

  return (
    <div>
      <h1>Contact</h1>
      <input onChange={(e) => setName(e.target.value)} />
      <button onClick={handleClick}>Submit</button>
    </div>
  );
}