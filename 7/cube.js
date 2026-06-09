function Cube() {
  let cubes = [];

  for (let i = 1; i * i * i < 100; i++) {
    cubes.push(i * i * i);
  }

  return (
    <>
      <h2>Cubes less than 100</h2>
      <p>{cubes.join(", ")}</p>
    </>
  );
}

export default Cube;