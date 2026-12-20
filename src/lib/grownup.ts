export function grownUpPair(): [number, number] {
  const pick = () => 18 + Math.floor(Math.random() * 30);
  return [pick(), pick()];
}

export function grownUpPairAgain(first: [number, number]): [number, number] {
  let next = grownUpPair();
  while (next[0] === first[0] && next[1] === first[1]) next = grownUpPair();
  return next;
}
