function Animals() {
  const animals = [
    { id: 101, label: "Horse" },
    { id: 102, label: "Turtle" },
    { id: 103, label: "Elephant" },
    { id: 104, label: "Monkey" },
  ];
  return (
    <>
      <ul>
        {animals.map((animal) => (
          <li key={animal.id}>{animal.label}</li>
        ))}
      </ul>
    </>
  );
}

export default Animals