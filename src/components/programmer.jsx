import { useState } from 'react';
import '../css/programmer.css';
import clsx from 'clsx';
import { HexaFormat, parse_Decimal } from '../utils/util';

// const DEC = 0;
// const BIN = 1;
// const HEXA = 2;

const DEC = 10;
const BIN = 2;
const HEXA = 16;

export default function Programmer() {
  const [oper1, setOper1] = useState('');
  const [operA, setOperA] = useState([]);
  const [result, setResult] = useState(0);
  const [displayResult, setDisplayResult] = useState('');
  const [operator, setOperator] = useState('');
  const [operatorA, setOperatorA] = useState([]);
  const [operFlag, setOperFlag] = useState(false);
  const [evalStr, setEvalStr] = useState('');
  const [inpStr, setInpStr] = useState('');
  const [newInput, setNewInput] = useState(true);
  const [mode, setMode] = useState(DEC);

  const [isDecimal, setIsDecimal] = useState(true);
  const [isBinary, setIsBinary] = useState(false);
  const [isHexa, setIsHexa] = useState(false);

  const changeMode = (tmode) => {
    let newBase = 0;
    let answer = 0;
    setMode(tmode);
    if (tmode === DEC) {
      setIsDecimal(true);
      setIsBinary(false);
      setIsHexa(false);
      newBase = 10;
      //answer = result.toString(newBase);
    } else if (tmode === BIN) {
      setIsDecimal(false);
      setIsBinary(true);
      setIsHexa(false);
      newBase = 2;
      //answer = (result >>> 0).toString(newBase);
    } else if (tmode === HEXA) {
      setIsDecimal(false);
      setIsBinary(false);
      setIsHexa(true);
      newBase = 16;
      //answer = (result >>> 0).toString(newBase);
    } else {
      // If wrong base mode, change to decimal by default
      setIsDecimal(true);
      setIsBinary(false);
      setIsHexa(false);
      newBase = 10;
    }
    answer = (result >>> 0).toString(newBase);
    setDisplayResult(answer);
  };

  const getDigit = (num) => {
    let numVal = oper1 + num;
    setOper1(numVal);
    setOperFlag(false);
    if (newInput) {
      setInpStr(num);
    } else {
      setInpStr((prev) => prev + num);
    }
    setNewInput(false);
    // console.log('numVal: ', numVal);
  };

  const handleOperator = (op) => {
    let tnum = 0;
    if (newInput) {
      tnum = result;
    } else {
      switch (mode) {
        case BIN:
          tnum = parseInt(oper1, 2);
          break;
        case DEC:
          tnum = Number(oper1);
          break;
        case HEXA:
          tnum = parseInt(oper1, 16);
          break;
      }
      //tnum = Number(oper1);
      if (typeof tnum != 'number') {
        tnum = 0;
      }
    }
    let tnumRepresent = '';
    switch (mode) {
      case BIN:
        tnumRepresent = tnum.toString(2);
        break;
      case DEC:
        tnumRepresent = tnum.toString();
        break;
      case HEXA:
        tnumRepresent = tnum.toString(16);
        break;
    }
    //const tEval = evalStr + tnumRepresent + op;
    let tEval = evalStr;
    if (op != 'not') {
      tEval += tnumRepresent + op;
      console.log('Save tnum: ', tnum);
      setEvalStr(tEval);
      setInpStr(tEval);
    } else if (op === 'not') {
      tEval += '~' + tnum;
      tnum = ~tnum;
      console.log('Save tnum: ', tnum);
      setEvalStr(tEval);
      setInpStr(tEval);
    }
    // console.log('Save tnum: ', tnum);
    // setEvalStr(tEval);
    // setInpStr(tEval);
    setOper1('');
    setOperFlag(true);
    if (mode === BIN && op != 'not') {
      tnum = (tnum >>> 0).toString(2);
      setOperA((prev) => [...prev, tnum]);
    } else if (mode === HEXA && op != 'not') {
      tnum = (tnum >>> 0).toString(16);
      setOperA((prev) => [...prev, tnum]);
    } else {
      setOperA((prev) => [...prev, tnum]);
    }
    if (op != 'not') {
      setOperatorA((prev) => [...prev, op]);
    }
    setNewInput(false);
  };

  const handleCalculate = () => {
    let operands = operA;
    if (operFlag) {
      operands = [...operands, 0];
    } else {
      operands = [...operands, oper1];
    }
    console.log(operands);
    console.log(operatorA);
    let j = 0;
    let operation = operatorA[0];
    let answer = parse_Decimal(operands[0], mode);
    let right_operand = 0;
    for (let i = 1; i < operands.length; i++, j++) {
      operation = operatorA[j];
      right_operand = parse_Decimal(operands[i], mode);
      switch (operation) {
        case '+':
          answer = answer + right_operand;
          break;
        case '-':
          answer = answer - right_operand;
          break;
        case '*':
          answer = answer * right_operand;
          break;
        case '/':
          answer = answer / right_operand;
          break;
        case 'and':
          answer = answer & right_operand;
          break;
        case 'or':
          answer = answer | right_operand;
          break;
        case 'xor':
          answer = answer ^ right_operand;
          break;
        case 'not':
          //   answer = answer / operands[i];
          break;
        case 'nor':
          answer = ~(answer | right_operand);
          break;
        case 'nand':
          answer = ~(answer & right_operand);
          break;
      }
      setNewInput(true);
    }
    console.log(`Answer : ${answer}`);

    if (mode === BIN) {
      setDisplayResult(answer.toString(2));
    } else if (mode === HEXA) {
      let t = answer.toString(16);
      console.log(t);
      setDisplayResult(HexaFormat(t));
    } else if (mode === DEC) {
      setDisplayResult(answer);
    }
    setResult(answer);
    setOper1('');
    setOperA([]);
    setOperFlag(false);
    setOperator('');
    setOperatorA([]);
    setEvalStr('');
  };

  const AC = () => {
    setOper1('');
    setOperA([]);
    setOperFlag(false);
    setOperator('');
    setOperatorA([]);
    setInpStr('0');
    setEvalStr('');
    setResult(0);
    setDisplayResult('0');
  };
  return (
    <div className="programmer">
      <div className="input_view">
        <label>{inpStr}</label>
      </div>
      <div className="output_view">
        <label>{displayResult}</label>
      </div>

      <div className="programmer_layout">
        <button
          className={clsx('btn', isDecimal && 'btn-highlight')}
          onClick={() => changeMode(DEC)}
        >
          dec
        </button>
        <button
          className={clsx('btn', isBinary && 'btn-highlight')}
          onClick={() => changeMode(BIN)}
        >
          bin
        </button>
        <button
          className={clsx('btn', isHexa && 'btn-highlight')}
          onClick={() => changeMode(HEXA)}
        >
          hexa
        </button>
        <button className="btn clear_p" onClick={AC}>
          AC
        </button>
        <button
          className={clsx('btn', !isHexa && 'btn-disable')}
          disabled={mode !== HEXA}
          onClick={() => getDigit('A')}
        >
          A
        </button>
        <button className="btn" onClick={() => handleOperator('and')}>
          and
        </button>
        <button className="btn" onClick={() => handleOperator('or')}>
          or
        </button>
        <button className="btn" onClick={() => handleOperator('not')}>
          not
        </button>
        <button className="btn" onClick={() => handleOperator('xor')}>
          xor
        </button>

        <button
          className={clsx('btn', !isHexa && 'btn-disable')}
          disabled={mode !== HEXA}
          onClick={() => getDigit('B')}
        >
          B
        </button>
        <button className="btn" onClick={() => handleOperator('nor')}>
          nor
        </button>
        <button className="btn" onClick={() => handleOperator('nand')}>
          nand
        </button>
        <button className="btn" onClick={() => handleOperator('/')}>
          /
        </button>
        <button className="btn" onClick={() => handleOperator('*')}>
          X
        </button>

        <button
          className={clsx('btn', !isHexa && 'btn-disable')}
          disabled={mode !== HEXA}
          onClick={() => getDigit('C')}
        >
          C
        </button>
        <button
          className={clsx('btn', isBinary && 'btn-disable')}
          disabled={mode === BIN}
          onClick={() => getDigit('7')}
        >
          7
        </button>
        <button
          className={clsx('btn', isBinary && 'btn-disable')}
          disabled={mode === BIN}
          onClick={() => getDigit('8')}
        >
          8
        </button>
        <button
          className={clsx('btn', isBinary && 'btn-disable')}
          disabled={mode === BIN}
          onClick={() => getDigit('9')}
        >
          9
        </button>
        <button className="btn" onClick={() => handleOperator('-')}>
          -
        </button>

        <button
          className={clsx('btn', !isHexa && 'btn-disable')}
          disabled={mode !== HEXA}
          onClick={() => getDigit('D')}
        >
          D
        </button>
        <button
          className={clsx('btn', isBinary && 'btn-disable')}
          disabled={mode === BIN}
          onClick={() => getDigit('4')}
        >
          4
        </button>
        <button
          className={clsx('btn', isBinary && 'btn-disable')}
          disabled={mode === BIN}
          onClick={() => getDigit('5')}
        >
          5
        </button>
        <button
          className={clsx('btn', isBinary && 'btn-disable')}
          disabled={mode === BIN}
          onClick={() => getDigit('6')}
        >
          6
        </button>
        <button className="btn" onClick={() => handleOperator('+')}>
          +
        </button>

        <button
          className={clsx('btn', !isHexa && 'btn-disable')}
          disabled={mode !== HEXA}
          onClick={() => getDigit('E')}
        >
          E
        </button>
        <button className="btn" onClick={() => getDigit('1')}>
          1
        </button>
        <button
          className={clsx('btn', isBinary && 'btn-disable')}
          disabled={mode === BIN}
          onClick={() => getDigit('2')}
        >
          2
        </button>
        <button
          className={clsx('btn', isBinary && 'btn-disable')}
          disabled={mode === BIN}
          onClick={() => getDigit('3')}
        >
          3
        </button>
        <button className="btn equalTo_p" onClick={handleCalculate}>
          =
        </button>

        <button
          className={clsx('btn', !isHexa && 'btn-disable')}
          disabled={mode !== HEXA}
          onClick={() => getDigit('F')}
        >
          F
        </button>
        <button className="btn" onClick={() => getDigit('0')}>
          0
        </button>
        <button
          className={clsx('btn', !isDecimal && 'btn-disable')}
          disabled={mode !== DEC}
          onClick={() => getDigit('.')}
        >
          .
        </button>
        <button className="btn" onClick={() => handleOperator('%')}>
          %
        </button>
      </div>
    </div>
  );
}
