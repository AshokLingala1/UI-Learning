import React from "react";
import Fruit from "./Fruit";

function Fruits() {
  let fruits = [
    { Name: "Apple", Cost: 120 },
    { Name: "Banana", Cost: 100 },
    { Name: "Gua", Cost: "60" },
  ];
  return (
      <div><ol>
          {fruits.map((fruit) => (
            <li key={fruit.Name}><Fruit Name={fruit.Name} Cost={fruit.Cost}/></li>
          ))}
          </ol>
    </div>
  );
}

export default Fruits;
