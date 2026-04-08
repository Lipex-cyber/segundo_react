function ListaHobbies() {
  const hobbies = ["Programar", "Ler livros", "Jogar videogame", "Cozinhar"];

  return (
    <div>
      <h3>Meus hobbies:</h3>
      <ul>
        {hobbies.map((hobby, index) => (
          <li key={index}>{hobby}</li>
        ))}
      </ul>
    </div>
  );
}

export default ListaHobbies;