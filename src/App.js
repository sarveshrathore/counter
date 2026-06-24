import "./App.css";
import Counter from "./components/Counter";

function App() {

  const counters = [
    {
      title: "Visitors",
      initialValue: 0
    },
    {
      title: "Likes",
      initialValue: 10
    },
    {
      title: "Downloads",
      initialValue: 50
    }
  ];

  return (
    <div className="container">
      <h1 className="title">Reusable Counter App</h1>

      <div className="counter-grid">
        {counters.map((item, index) => (
          <Counter
            key={index}
            title={item.title}
            initialValue={item.initialValue}
          />
        ))}
      </div>
    </div>
  );
}

export default App;