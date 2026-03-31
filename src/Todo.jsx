import { useState } from "react";

function TodoApp() {
  const [todos, setTodos] = useState([]);

  return (
    <div>
      <CreateTodoForm setTodos={setTodos} />
      <TodoList todos={todos} setTodos={setTodos} />
    </div>
  );
}

function CreateTodoForm({ setTodos }) {
  const [titleInput, setTitleInput] = useState("");
  const [deadlineInput, setDeadlineInput] = useState("");
  const [error, setError] = useState(null);

  const onSubmit = (event) => {
    // Hindra formulär från att ladda om hela sidan
    event.preventDefault();

    // Enkel validering på titel och datum
    if (titleInput.length === 0) {
      // Sätt felmeddelande
      setError("You must provide a title");
      return;
    }

    const date = Date.parse(deadlineInput);
    if (Number.isNaN(date)) {
      // Sätt felmeddelande
      setError("You must provide a valid date");
      return;
    }

    // Skapa todo objekt
    const todo = {
      title: titleInput,
      deadline: new Date(date),
      done: false,
    };

    // Lägg in todo objekt i 'todos' state genom spread operator
    setTodos((prev) => [...prev, todo]);

    // Töm formulär och felmeddelande
    setTitleInput("");
    setDeadlineInput("");
    setError(null);
  };

  return (
    <section>
      <h2>Create Todo</h2>
      <form onSubmit={onSubmit}>
        <label>Title</label>
        <input
          value={titleInput}
          onChange={(event) => setTitleInput(event.target.value)}
        />

        <label>Deadline</label>
        <input
          type="date"
          value={deadlineInput}
          onChange={(event) => setDeadlineInput(event.target.value)}
        />

        {error && <div>Error: {error}</div>}

        <button type="submit">Submit</button>
      </form>
    </section>
  );
}

function TodoList({ todos, setTodos }) {
  const toggleDone = (index) => {
    // Ändra specifik todo (index) genom att mappa hela arrayen
    setTodos((prev) =>
      prev.map((todo, i) => {
        // Om det inte är rätt todo att uppdatera, returnera det gamla värdet
        if (i !== index) return todo;

        // Det är rätt todo att uppdatera, kopiera och ändra på 'done'
        return { ...todo, done: !todo.done };
      }),
    );
  };

  return (
    <section>
      <h2>Todos</h2>
      <ul>
        {todos.map((todo, index) => (
          <li>
            <Todo
              key={index}
              todo={todo}
              toggleDone={() => toggleDone(index)}
            />
          </li>
        ))}
      </ul>
    </section>
  );
}

function Todo({ todo, toggleDone }) {
  return (
    <article>
      <h3>{todo.title}</h3>
      <p>Deadline: {todo.deadline.toLocaleString()}</p>
      <label>Completed: </label>
      <input type="checkbox" checked={todo.done} onChange={toggleDone} />
    </article>
  );
}

export default TodoApp;
