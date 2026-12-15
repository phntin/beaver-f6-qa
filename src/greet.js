export function greet(name) {
  return `Yo, ${name}!`;
}

export function shout(name) {
  return greet(name).toUpperCase();
}

export function whisper(name) { return greet(name).toUpperCase(); }
