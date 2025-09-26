import { useState, useCallback } from "react";

function App() {
  const [dish, setDish] = useState("🍝 Pasta");

  // Memoized function
  const cook = useCallback(() => {
    console.log("Cooking:", dish);
  }, [dish]);

  // Function to toggle between Pasta and Pizza
  const toggleDish = () => {
    setDish(prevDish => (prevDish === "🍝 Pasta" ? "🍕 Pizza" : "🍝 Pasta"));
  };

  return (
    <>
      <h1>Today's Dish: {dish}</h1>
      <button onClick={toggleDish}>Change Dish</button>
      <button onClick={cook}>Cook</button>
    </>
  );
}

export default App;
