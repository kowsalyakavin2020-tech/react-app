
import { useState } from "react";

export default function About() {
  const [section, setSection] = useState("");

  return (
    <div>
      <h1>About Us</h1>

      <button onClick={() => setSection("company")}>Company</button>
      <button onClick={() => setSection("team")}>Team</button>
      <button onClick={() => setSection("mission")}>Mission</button>

      <div style={{ marginTop: "20px" }}>
        {section === "company" && (
          <div>
            <h2>🏢 Company</h2>
            <p>We are a leading food delivery company.</p>
          </div>
        )}

        {section === "team" && (
          <div>
            <h2>👨‍💻 Team</h2>
            <p>Our team consists of skilled developers and designers.</p>
          </div>
        )}

        {section === "mission" && (
          <div>
            <h2>🎯 Mission</h2>
            <p>Our mission is to deliver quality food quickly.</p>
          </div>
        )}
      </div>
    </div>
  );
}