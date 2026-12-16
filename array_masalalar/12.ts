function topThree(numbers: number[]): number[] {
  return numbers.reduce<number[]>((top, n) => {
    const result = [...top, n];
    if (result.length > 3) {
      // eng kichigini olib tashlaymiz
      result.splice(result.indexOf(Math.min(...result)), 1);
    }
    return result;
  }, []).reduce<number[]>((ordered, n) => {
    // 3 ta elementni kamayish tartibida joylash (sort ishlatmasdan)
    const pos = ordered.findIndex((x) => x < n);
    ordered.splice(pos === -1 ? ordered.length : pos, 0, n);
    return ordered;
  }, []);
}

function masala12(): void {
  const numbers = [15, 80, 23, 90, 45, 12, 99, 67, 34, 88];
  console.log("12-masala:", topThree(numbers)); // [99, 90, 88]
}

masala12();

export {};
