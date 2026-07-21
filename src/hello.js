export function greeting(name) {
  const recipient = name?.trim();

  if (!recipient) {
    return "Hello, world!";
  }

  return `Hello, ${recipient}!`;
}

if (import.meta.url === `file://${process.argv[1]}`) {
  console.log(greeting(process.argv[2]));
}
