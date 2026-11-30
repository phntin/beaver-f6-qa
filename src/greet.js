export function greet(name) {
  return `Hey, ${name}!`;
}

export function shout(name) {
  return greet(name).toUpperCase();
}
