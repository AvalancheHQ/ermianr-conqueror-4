import { bench, describe } from "vitest";

describe("Array operations", () => {
  bench("Array.push", () => {
    const array: number[] = [];
    for (let i = 0; i < 1000; i++) {
      array.push(i);
    }
  });

  bench("Array spread", () => {
    let array: number[] = [];
    for (let i = 0; i < 1000; i++) {
      array = [...array, i];
    }
  });

  bench("Array.concat", () => {
    let array: number[] = [];
    for (let i = 0; i < 1000; i++) {
      array = array.concat(i);
    }
  });
});

describe("String operations", () => {
  bench("String concatenation", () => {
    let str = "";
    for (let i = 0; i < 100; i++) {
      str += "test";
    }
    return str;
  });

  bench("String template", () => {
    let str = "";
    for (let i = 0; i < 100; i++) {
      str = `${str}test`;
    }
    return str;
  });

  bench("Array join", () => {
    const parts: string[] = [];
    for (let i = 0; i < 100; i++) {
      parts.push("test");
    }
    return parts.join("");
  });
});
