import { useState } from "react";
import "./App.css";
import Exercise2 from "./exercises/Exercise2";
import Exercise3 from "./exercises/Exercise3";
import { Exercise4Footer, Exercise4Greeting } from "./exercises/Exercise4";
import Exercise5 from "./exercises/Exercise5";
import Exercise6Card from "./exercises/Exercise6";
import { Exercise7UserCard } from "./exercises/Exercise7";
import TodoApp from "./Todo";

function Exercises() {
  const users = [
    {
      name: "Anna Svensson",
      role: "Designer",
      avatar: "https://i.pravatar.cc/150?img=1",
    },
    {
      name: "Erik Lindgren",
      role: "Developer",
      avatar: "https://i.pravatar.cc/150?img=2",
    },
    {
      name: "Sara Johansson",
      role: "Product Manager",
      avatar: "https://i.pravatar.cc/150?img=3",
    },
  ];

  return (
    <>
      <Exercise2 />
      <Exercise3 />

      <Exercise4Greeting />
      <Exercise4Greeting />
      <Exercise4Greeting />
      <Exercise4Footer />

      <Exercise5 name="Glass" price={5.0} category="snacks" />
      <Exercise5 name="Godis" price={50.0} category="snacks" />
      <Exercise5 name="Duschkräm" price={15.0} />

      <Exercise6Card>
        <h2 style={{ color: "white" }}>Nyheter</h2>
        <p style={{ color: "hsl(0, 0%, 75%)" }}>Klicka för att se nyheter!</p>
        <a href="#">Se nyheter</a>
      </Exercise6Card>

      {users.map((user) => (
        <Exercise7UserCard user={user} />
      ))}
    </>
  );
}

function Counter() {
  const [count, setCount] = useState(1);

  const increment = () => {
    setCount((count) => count + 1);
    setCount((count) => count + 1);
    setCount((count) => count + 1);
    setCount((count) => count + 1);
    setCount((count) => count + 1);
    setCount((count) => count + 1);
    setCount((count) => count + 1);
    setCount((count) => count + 1);
  };

  return (
    <div>
      <p>Counter: {count}</p>
      <button onClick={increment}>Increment</button>
    </div>
  );
}

function InputExample() {
  const [input, setInput] = useState("");

  const onSubmit = (event) => {
    event.preventDefault();

    setInput("");
    console.log("Submit");
  };

  return (
    <form onSubmit={onSubmit}>
      <input value={input} onChange={(event) => setInput(event.target.value)} />

      <div>Input: {input}</div>

      <button>Submit</button>
    </form>
  );
}

function App() {
  return (
    <>
      <Counter />
      <InputExample />
      <TodoApp />
    </>
  );
}

export default App;
