import React from "react";

function App(){
  const colors= ["Red", "Blue", "Green", "Yellow", "Purple"];

  return (
    <div>
      
      <h2>Color List</h2>
      <ul>
        {colors.map((color,index)=>(
          <li key={index}>{color}</li>
        ))}
      </ul>
      </div>

    
  );
}

export default App;