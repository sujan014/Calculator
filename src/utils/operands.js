export const Unary = 1;
export const Binary = 2;

export const Pi = Math.PI;
export const E = Math.E;
export const Highest = 3;
export const High = 2;
export const Low = 1;
export const Lowest = 0;

export const sin = {
  name: 'sin',
  symb: 'sin',
  type: Unary,
};
export const cos = {
  name: 'cos',
  symb: 'cos',
  type: Unary,
};
export const tan = {
  name: 'tan',
  symb: 'tan',
  type: Unary,
};
export const cot = {
  name: 'cot',
  symb: 'cot',
  type: Unary,
};
export const sec = {
  name: 'sec',
  symb: 'sec',
  type: Unary,
};
export const cosec = {
  name: 'cosec',
  symb: 'csc',
  type: Unary,
};
export const square = {
  name: 'square',
  symb: '^2',
  type: Unary,
};
export const inverse = {
  name: 'inverse',
  symb: '1/x',
  type: Unary,
};
export const absolute = {
  name: 'absolute',
  symb: '|x|',
  type: Unary,
};
export const exp = {
  name: 'exp',
  symb: '.e+',
  type: Binary,
  precedence: Highest,
};
export const square_root = {
  name: 'sq_root',
  symb: '√',
  type: Unary,
};
export const pow = {
  name: 'pow',
  symb: '^',
  type: Binary,
  precedence: High,
};
export const ten_pow = {
  name: 'ten_pow',
  symb: '10^',
  type: Unary,
};
export const log = {
  name: 'log',
  symb: 'log',
  type: Unary,
};
export const ln = {
  name: 'ln',
  symb: 'ln',
  type: Unary,
};
export const factorial = {
  name: 'factorial',
  symb: '!',
  type: Unary,
};
export const mod = {
  name: 'mod',
  symb: '%',
  type: Binary,
  precedence: Low,
};
export const divide = {
  name: 'divide',
  symb: '/',
  type: Binary,
  precedence: Low,
};
export const multiply = {
  name: 'multiple',
  symb: 'x',
  type: Binary,
  precedence: Low,
};
export const subtract = {
  name: 'subtract',
  symb: '-',
  type: Binary,
  precedence: Low,
};
export const add = {
  name: 'add',
  symb: '+',
  type: Binary,
  precedence: Low,
};
export const negate = {
  name: 'negate',
  symb: '+/-',
  type: Unary,
};

export const and = {
  name: 'and',
  symb: ' & ',
  type: Binary,
  precedence: Low,
};
export const or = {
  name: 'or',
  symb: ' | ',
  type: Binary,
  precedence: Low,
};
export const not = {
  name: 'not',
  symb: '~',
  type: Unary,
};
export const xor = {
  name: 'xor',
  symb: ' ⊕ ',
  type: Binary,
  precedence: Low,
};
export const nand = {
  name: 'nand',
  symb: ' NAND ',
  type: Binary,
  precedence: Low,
};
export const nor = {
  name: 'nor',
  symb: ' NOR ',
  type: Binary,
  precedence: Low,
};
