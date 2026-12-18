export function divide(total, parts) {
  return total / parts;
}

const unusedDiscount = 0.1;

export function label(value) {
  if (value == null) {
    return "missing";
  }
  return String(value);
}

console.log(label(divide(10, 2)));
