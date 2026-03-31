---
author: Lektion 3 - State & events
date: MMMM dd, YYYY
paging: "%d / %d"
---

# Lektion 3

```javascript
const [mood, setMood] = useState("glad");
```

## Dagens agenda

1. Frågor och repetition
2. Genomgång av övningar
3. useState — data som ändras
4. Events — onClick, onChange
5. Functional updates
6. Kahoot quiz
7. Övning med handledning

---

# Problemet

Hittills: statisk data. Props ändras inte.

Men appar är interaktiva — användaren klickar, skriver, navigerar.

Vi behöver data som **ändras över tid** och automatiskt **uppdaterar UI:t**.

---

# useState

```jsx
import { useState } from "react";

function Counter() {
  const [count, setCount] = useState(0);

  return (
    <div>
      <p>Antal: {count}</p>
      <button onClick={() => setCount(count + 1)}>
        Öka
      </button>
    </div>
  );
}
```

---

# useState — steg för steg

```jsx
const [count, setCount] = useState(0);
```

- `count` — nuvarande värde (börjar på 0)
- `setCount` — funktion som uppdaterar värdet
- `useState(0)` — hook som skapar state med startvärde

Konvention: `[something, setSomething]`

---

# Vad händer vid klick?

1. Användaren klickar
2. `setCount(count + 1)` anropas
3. React uppdaterar `count`
4. React kör componenten igen (**re-render**)
5. Ny JSX med nytt värde visas

---

# Regel: Mutera aldrig state direkt

```jsx
// FEL — ingen re-render
count = count + 1;

// RÄTT — triggar re-render
setCount(count + 1);
```

Använd alltid **setter-funktionen**.

---

# Snabbfråga

Vad loggas här?

```jsx
const [count, setCount] = useState(0);

function handleClick() {
  setCount(count + 1);
  console.log(count);
}
```

Skriv i chatten!

---

# Svar

**0** — state-uppdateringar är asynkrona.

Det nya värdet finns vid **nästa render**, inte direkt efter `set`.

---

# Event handling

```jsx
function App() {
  function handleClick() {
    console.log("Klickad!");
  }

  return <button onClick={handleClick}>Klicka</button>;
}
```

Skicka **referens** (`handleClick`), inte **anrop** (`handleClick()`).

---

# Vanliga events

| Event | Används för |
|-------|-------------|
| `onClick` | Klick |
| `onChange` | Input ändras |
| `onSubmit` | Formulär skickas |
| `onMouseEnter` | Hover |
| `onKeyDown` | Tangent trycks |

---

# onChange och input

```jsx
const [text, setText] = useState("");

<input
  value={text}
  onChange={(e) => setText(e.target.value)}
/>
<p>Du skrev: {text}</p>
```

`e.target.value` — det som användaren skrivit.

---

# Snabbfråga

Vad är skillnaden?

```jsx
<button onClick={handleClick}>
<button onClick={handleClick()}>
```

Skriv i chatten!

---

# Svar

- `onClick={handleClick}` — skickar referens, körs vid **klick**
- `onClick={handleClick()}` — anropar direkt vid **render**

Behöver skicka argument? Omslut:

```jsx
<button onClick={() => handleClick(id)}>
```

---

# Functional updates

Om nytt värde beror på det gamla — använd en funktion:

```jsx
// Kan ge fel vid snabba klick
setCount(count + 1);

// Säkrare — alltid senaste värdet
setCount((prev) => prev + 1);
```

---

# Flera state-variabler

```jsx
const [name, setName] = useState("");
const [email, setEmail] = useState("");
const [agreed, setAgreed] = useState(false);
```

Varje state-variabel uppdateras oberoende.

---

# State är lokal

```jsx
<Counter />  {/* Egen count */}
<Counter />  {/* Egen count */}
```

Klick på den ena påverkar inte den andra.

---

# State med arrayer och objekt

State kan vara mer än strängar och siffror.

```jsx
const [todos, setTodos] = useState(["Handla", "Städa"]);
const [user, setUser] = useState({ name: "Anna", age: 25 });
```

Men det finns en viktig regel...

---

# Setter funktionen kräver en ny referens

React upptäcker ändringar genom **referensjämförelse** (===).

Om du muterar samma objekt/array ser React ingen skillnad, alltså ingen re-render.

```jsx
// FEL — muterar arrayen direkt
todos.push("Laga mat");
setTodos(todos); // Samma referens — React skippar render!

// RÄTT — ny array
setTodos([...todos, "Laga mat"]);
```

---

# Arrayer — lägga till

Använd spread (`...`) för att kopiera och lägga till:

```jsx
const [items, setItems] = useState(["A", "B"]);

// Lägg till sist
setItems([...items, "C"]);

// Lägg till först
setItems(["C", ...items]);
```

---

# Arrayer — ta bort

Använd `filter` — returnerar en **ny** array:

```jsx
const [todos, setTodos] = useState(["Handla", "Städa", "Koda"]);

function removeTodo(index) {
  setTodos(todos.filter((_, i) => i !== index));
}
```

---

# Arrayer — uppdatera ett element

Använd `map` — returnerar en **ny** array:

```jsx
const [counts, setCounts] = useState([0, 0, 0]);

function increment(index) {
  setCounts(counts.map((c, i) =>
    i === index ? c + 1 : c
  ));
}
```

---

# Objekt — uppdatera en egenskap

Spread objektet och skriv över det som ändras:

```jsx
const [user, setUser] = useState({ name: "Anna", age: 25 });

// FEL — muterar direkt
user.age = 26;
setUser(user);

// RÄTT — nytt objekt
setUser({ ...user, age: 26 });
```

---

# Nästlade objekt

Varje nivå måste kopieras:

```jsx
const [profile, setProfile] = useState({
  name: "Anna",
  address: { city: "Stockholm", zip: "11122" },
});

setProfile({
  ...profile,
  address: { ...profile.address, city: "Göteborg" },
});
```

Djupt nästlade strukturer blir krångliga — håll state platt när det går.

---

# Array av objekt — vanligt mönster

```jsx
const [todos, setTodos] = useState([
  { id: 1, text: "Handla", done: false },
  { id: 2, text: "Städa", done: true },
]);

function toggleTodo(id) {
  setTodos(todos.map((todo) =>
    todo.id === id ? { ...todo, done: !todo.done } : todo
  ));
}
```

`map` + spread — uppdatera **ett** objekt, kopiera resten.

---

# Snabbfråga

Vad är felet?

```jsx
const [items, setItems] = useState(["A", "B", "C"]);

function addItem() {
  items.push("D");
  setItems(items);
}
```

Skriv i chatten!

---

# Svar

`push` muterar den befintliga arrayen — samma referens.

React ser ingen skillnad och skippar re-render.

```jsx
// Rätt
function addItem() {
  setItems([...items, "D"]);
}
```

---

# Tumregel: vilka metoder är säkra?

| Muterar (undvik) | Returnerar ny (använd) |
|------------------|------------------------|
| `push`, `pop` | `[...arr, item]` |
| `splice` | `filter` |
| `arr[i] = x` | `map` |
| `sort`, `reverse` | `toSorted`, `toReversed` |

---

# Sammanfattning

- `useState` ger data som ändras och triggar re-render
- Setter-funktionen (`set...`) uppdaterar state
- Events: `onClick`, `onChange` fångar interaktioner
- Mutera aldrig state direkt — alltid skapa nytt
- State är lokalt per component-instans
