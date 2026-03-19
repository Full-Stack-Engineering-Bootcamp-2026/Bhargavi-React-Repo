const myInfo = {
  name: "Bhargavi Thorat",
  batch: "Full Stack Engineering Bootcamp 2026"
};

function App() {
  const now = new Date();

  const hour = now.getHours();
  const time = now.toLocaleTimeString();
  const date = now.toLocaleDateString();

  let greeting = "";

  if (hour < 12) {
    greeting = "Good Morning";
  } else if (hour < 18) {
    greeting = "Good Afternoon";
  } else if (hour < 21) {
    greeting = "Good Evening";
  } else {
    greeting = "Good Night";
  }

  return (
    <div className="container">
      <h1>{greeting}, {myInfo.name}</h1>

      <p style={{ fontSize: "20px",MarginTop:"50px" }}>
        Batch: {myInfo.batch}
      </p>

      <ul>
        <li>Date: {date}</li>
        <li>Time: {time}</li>
      </ul>
    </div>
  );
}

export default App;