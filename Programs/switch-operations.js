const LEFT = 12;
const RIGHT = 4;

export function describeOperation(operator) {
  if (operator === null) return 'No operator chosen.';
  switch (operator.trim()) {
    case '+': return `12 + 4 = ${LEFT + RIGHT}`;
    case '-': return `12 − 4 = ${LEFT - RIGHT}`;
    case '*': return `12 × 4 = ${LEFT * RIGHT}`;
    case '/': return `12 ÷ 4 = ${LEFT / RIGHT}`;
    default: return 'Choose one of +, -, * or /.';
  }
}
