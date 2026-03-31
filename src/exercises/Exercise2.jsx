function Exercise2() {
  const name = "Ironman";
  const birthYear = 1985;
  const hobbies = ["Programmering", "Skidåkning", "Läsning"];
  const address = {
    city: "Örebro",
    country: "Sweden",
  };

  return (
    <>
      <h1>{name}</h1>
      <p>{new Date().getFullYear() - birthYear}</p>

      <p>Jag har {hobbies.length} hobbies.</p>

      <p>
        {address.city} - {address.country}
      </p>

      {/*
            IIFE
            Immediately Invoked Function Expression
            */}
      <p>
        {(function () {
          if (Math.random() < 0.5) {
            return "Win";
          } else {
            return "Loss";
          }
        })()}
      </p>
    </>
  );
}

export default Exercise2;
