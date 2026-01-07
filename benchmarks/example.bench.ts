import { bench, describe } from "vitest";

/**
 * Example benchmark demonstrating CodSpeed integration
 * Add your own benchmarks here to measure performance
 */

function fibonacci(n: number): number {
  if (n < 2) return n;
  return fibonacci(n - 1) + fibonacci(n - 2);
}

function sortArray(arr: number[]): number[] {
  return [...arr].sort((a, b) => a - b);
}

describe("fibonacci", () => {
  bench("fibo 10", () => {
    fibonacci(10);
  });

  bench("fibo 15", () => {
    fibonacci(15);
  });
});

describe("array operations", () => {
  const testArray = Array.from({ length: 1000 }, () =>
    Math.floor(Math.random() * 1000),
  );

  bench("sort 1000 numbers", () => {
    sortArray(testArray);
  });

  bench("filter even numbers", () => {
    testArray.filter((n) => n % 2 === 0);
  });
});
