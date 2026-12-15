export function greet(name) {
  return `Yo, ${name}!`;
}

export function shout(name) {
  return greet(name).toUpperCase();
}

export function whisper(name) { return greet(name).toLowerCase(); }

export function farewell(name) { return `Bye, ${name}!`; }

export function cheer(name) { return greet(name) + "?"; }
