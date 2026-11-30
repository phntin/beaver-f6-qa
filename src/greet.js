export function greet(name) {
  return `Howdy, ${name}!`;
}

export function shout(name) {
  return greet(name).toUpperCase();
}
