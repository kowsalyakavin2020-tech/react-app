import { useState } from "react";

export default function Profile() {
  const [section, setSection] = useState("");

  return (
    <div>
      <h1>My Profile</h1>

      <button onClick={() => setSection("basic")}>Basic Info</button>
      <button onClick={() => setSection("skills")}>Skills</button>
      <button onClick={() => setSection("projects")}>Projects</button>

      <div style={{ marginTop: "20px" }}>
        {section === "basic" && (
          <div>
            <h2>👤 Basic Info</h2>
            <p>Name: Kowsi</p>
            <p>Role: Frontend Developer</p>
            <p>Location: Chennai</p>
          </div>
        )}

        {section === "skills" && (
          <div>
            <h2>💻 Skills</h2>
            <p>React</p>
            <p>JavaScript</p>
            <p>CSS</p>
          </div>
        )}

        {section === "projects" && (
          <div>
            <h2>📂 Projects</h2>
            <p>Food App</p>
            <p>Portfolio Website</p>
            <p>E-commerce App</p>
          </div>
        )}
      </div>
    </div>
  );
}