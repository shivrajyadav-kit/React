import { useState, useEffect } from "react";
import { useSpecialChai } from "./hooks/useSpecial.js";

export function App() {
  const { chai, loading, error } = useSpecialChai();
  const [message, setmessage] = useState("Loading...");

  useEffect(() => {
    fetch(`http://localhost:5173`)
      .then((res) => res.json())
      .then((data) => setmessage(data.message))
      .catch(() => setmessage("Failed to load"));
  }, []);
  if (loading) return <h2>loading...</h2>;
  if (error) return <h2>Error: {error}</h2>;

  return (
    <div>
      <h1>Welcome to Our Website</h1>
      <p>Serving cool with react</p>
      <h2>{message}</h2>
      <ChaiMenu />
      <h3>{chai.name}</h3>
    </div>
  );
}
