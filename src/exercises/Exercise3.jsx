function Exercise3() {
  const title = "Min sida";
  const imageUrl = "https://i.pravatar.cc/150";

  return (
    <>
      <h1 class="title">{title}</h1>
      <img src={imageUrl} alt="Profilbild" />
      <p>Välkommen till min sida.</p>
      <br />
      <label for="name">Namn:</label>
      <input type="text" id="name" />
    </>
  );
}

export default Exercise3;
