function Exercise5({ name, price, category = "Övrigt" }) {
  return (
    <div>
      <h3>{name}</h3>
      <p>{price}kr</p>
      <span>{category}</span>
    </div>
  );
}

export default Exercise5;
