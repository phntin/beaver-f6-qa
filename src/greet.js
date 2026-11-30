export function greet(name) {
  return `Yo, ${name}!`;
}

export function shout(name) {
  return greet(name).toUpperCase();
}
