import { Binary, Unary } from './operands';

export function HexaFormat(hexaValue) {
  // hexaValue is string representation of hexadecimal values
  let newHexa = '';
  for (let i = 0; i < hexaValue.length; i++) {
    if (hexaValue[i] === 'a') {
      newHexa += 'A';
    } else if (hexaValue[i] === 'b') {
      newHexa += 'B';
    } else if (hexaValue[i] === 'c') {
      newHexa += 'C';
    } else if (hexaValue[i] === 'd') {
      newHexa += 'D';
    } else if (hexaValue[i] === 'e') {
      newHexa += 'E';
    } else if (hexaValue[i] === 'f') {
      newHexa += 'F';
    } else if (Number(hexaValue[i]) >= 0 && Number(hexaValue[i]) <= 9) {
      newHexa += hexaValue[i];
    }
  }
  return newHexa;
}

export function Sin(degrees) {
  const rads = (degrees * Math.PI) / 180;
  return Math.sin(rads);
}
export function Cos(degrees) {
  const rads = (degrees * Math.PI) / 180;
  return Math.cos(rads);
}
export function Tan(degrees) {
  const rads = (degrees * Math.PI) / 180;
  return Math.tan(rads);
}
export function Cot(degrees) {
  const rads = (degrees * Math.PI) / 180;
  return 1 / Math.tan(rads);
}
export function Sec(degrees) {
  const rads = (degrees * Math.PI) / 180;
  return 1 / Math.cos(rads);
}
export function Csc(degrees) {
  const rads = (degrees * Math.PI) / 180;
  return Math.sin(rads);
}

const factorial = (n) => (n <= 1 ? 1 : n * factorial(n - 1));

export function Evaluate_Unary(operator, operand) {
  let answer = 0;
  console.log('Operator');
  console.log(operator);
  switch (operator.name) {
    case 'sin':
      answer = Sin(operand);
      break;
    case 'cos':
      answer = Cos(operand);
      break;
    case 'tan':
      answer = Tan(operand);
      break;
    case 'cot':
      answer = Cot(operand);
      break;
    case 'sec':
      answer = Sec(operand);
      break;
    case 'cosec':
      answer = Csc(operand);
      break;
    case 'square':
      answer = operand * operand;
      break;
    case 'inverse':
      answer = 1 / operand;
      break;
    case 'absolute':
      answer = Math.abs(operand);
      break;
    case 'sq_root':
      answer = Math.sqrt(operand);
      break;
    case 'ten_pow':
      answer = Math.pow(10, operand);
      break;
    case 'log':
      answer = Math.log10(operand);
      break;
    case 'ln':
      answer = Math.log(operand);
      break;
    case 'factorial':
      answer = factorial(operand);
      break;
    case 'negate':
      answer = -1 * operand;
      break;
    case 'not':
      console.log(`operand: ${operand}`);
      answer = ~operand;
      console.log(`ans: ${answer}`);
      break;
  }
  return answer;
}

export function operation_symbol(operator, operand) {
  let answer = 0;
  switch (operator.name) {
    case 'sin':
      answer = `sin(${operand})`;
      break;
    case 'cos':
      answer = `cos(${operand})`;
      break;
    case 'tan':
      answer = `tan(${operand})`;
      break;
    case 'cot':
      answer = `cot(${operand})`;
      break;
    case 'sec':
      answer = `sec(${operand})`;
      break;
    case 'cosec':
      answer = `cosec(${operand})`;
      break;
    case 'square':
      answer = `${operand}^2`;
      break;
    case 'inverse':
      answer = `1/${operand}`;
      break;
    case 'absolute':
      answer = `abs(${operand})`;
      break;
    case 'sq_root':
      answer = `√${operand}`;
      break;
    case 'ten_pow':
      answer = `10^${operand}`;
      break;
    case 'log':
      answer = `log${operand}`;
      break;
    case 'ln':
      answer = `ln${operand}`;
      break;
    case 'factorial':
      answer = `${operand}!`;
      break;
    case 'negate':
      answer = `(-${operand})`;
      break;
    case 'not':
      answer = `(${operator.symb}${operand})`;
      break;
    default:
      //answer = `${operand}${operator.symb}`;
      answer = `${operator.symb}`;
      break;
  }
  return answer;
}

export const evaluate_Operator = (operator, operand) => {
  let operator_value = 0;
  if (operator.type === Unary) {
    operator_value = Evaluate_Unary(operator, operand);
    //console.log('unary op value = ', operator_value);
  } else if (operator.type === Binary) {
    operator_value = operand;
    //console.log('binary op value = ', operator_value);
  }
  return operator_value;
};

export const EvaluateExpression = (expression) => {
  let j = 0;
  console.log('exp to evaluate: ');
  console.log(expression);
  let answer = expression[0];
  let operation = {};
  for (let i = 1; i < expression.length; i++, j++) {
    if (typeof expression[i] === 'object') {
      operation = expression[i];
    } else if (typeof expression[i] === 'number') {
      // perform calculation
      let secOp = expression[i];
      switch (operation.name) {
        case 'exp':
          answer = answer * Math.pow(10, secOp);
          break;
        case 'pow':
          answer = Math.pow(answer, secOp);
          break;
        case 'mod':
          answer = answer % secOp;
          break;
        case 'divide':
          answer = answer / secOp;
          break;
        case 'multiple':
          answer = answer * secOp;
          break;
        case 'subtract':
          answer = answer - secOp;
          break;
        case 'add':
          answer = answer + secOp;
          break;
      }
    }
  }
  return answer;
};

export function parse_Decimal(value, base) {
  if (base === 10) {
    return Number(value);
  } else if (base === 2) {
    return parseInt(value, 2);
  } else if (base === 16) {
    return parseInt(value, 16);
  }
  return Number(value);
}
