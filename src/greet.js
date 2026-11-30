export function greet(name) {
  return `Hi, ${name}!`;
}

export function shout(name) {
  return greet(name).toUpperCase();
}
