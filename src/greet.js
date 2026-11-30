export function greet(name) {
  return `Greetings, ${name}!`;
}

export function shout(name) {
  return greet(name).toUpperCase();
}
