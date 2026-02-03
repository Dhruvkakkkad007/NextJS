import React from "react";

async function PrimePage({
  params,
}: {
  params: Promise<{ start: string; end: string }>;
}) {
  const { start, end } = await params;

  const s = Number(start);
  const e = Number(end);

  let a: number[] = [];

  function isPrime(n: number) {
    if (n <= 1) return;

    for (let i = 2; i <= Math.sqrt(n); i++) {
      if (n % i === 0) return;
    }

    a.push(n);
  }

  for (let i = s; i <= e; i++) {
    isPrime(i);
  }

  return (
    <div>
      <div>Prime Numbers: {a.join(" ")}</div>
    </div>
  );
}

export default PrimePage;
