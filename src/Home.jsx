import { useContext, useState } from "react";
import { AppContext } from "./AppContext";

export default function Home() {
  const { state, dispatch } = useContext(AppContext);
  const [section, setSection] = useState("");

  return (
    <div>
      <h1>Home</h1>
      <h2>Welcome {state.user}</h2>
      <h3>Orders: {state.count}</h3>

      <button onClick={() => dispatch({ type: "INCREMENT" })}>
        Order Food
      </button>

      <br /><br />

      <button onClick={() => setSection("offers")}>Offers</button>
      <button onClick={() => setSection("menu")}>Menu</button>
      <button onClick={() => setSection("about")}>About</button>

      <div style={{ marginTop: "20px" }}>
        {section === "offers" && (
          <div>
            <h2>🔥 Offers</h2>
            <p>50% Discount on Pizza</p>
            <p>Buy 1 Get 1 Free Burger</p>
          </div>
        )}

        {section === "menu" && (
          <div>
            <h2>🍔 Menu</h2>
            <p>Pizza - ₹199</p>
            <p>Burger - ₹99</p>
            <p>Pasta - ₹149</p>
          </div>
        )}

        {section === "about" && (
          <div>
            <h2>ℹ️ About</h2>
            <p>We provide the best food in town.</p>
          </div>
        )}
      </div>
    </div>
  );
}