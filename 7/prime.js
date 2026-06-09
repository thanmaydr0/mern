function Prime() {
  let primes = [];

  for (let i = 2; i < 100; i++) {
    let flag = true;

    for (let j = 2; j < i; j++) {
      if (i % j === 0) {
        flag = false;
        break;
      }
    }

    if (flag) primes.push(i);
  }

  return (
    <>
      <h2>Primes less than 100</h2>
      <p>{primes.join(", ")}</p>
    </>
  );
}

export default Prime;