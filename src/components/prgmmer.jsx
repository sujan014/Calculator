import { useState } from 'react';
import '../css/programmer.css';
import clsx from 'clsx';
import {
  evaluate_Operator,
  EvaluateExpression,
  HexaFormat,
  operation_symbol,
  parse_Decimal,
} from '../utils/util';
import {
  add,
  and,
  Binary,
  divide,
  mod,
  multiply,
  nand,
  nor,
  not,
  or,
  subtract,
  Unary,
  xor,
} from '../utils/operands';

// const DEC = 0;
// const BIN = 1;
// const HEXA = 2;

const DEC = 10;
const BIN = 2;
const HEXA = 16;

export default function Prgrmmer() {
  const [oper1, setOper1] = useState('');
  const [operA, setOperA] = useState([]);
  const [result, setResult] = useState(0);
  const [displayResult, setDisplayResult] = useState('');
  const [operator, setOperator] = useState('');
  const [operatorA, setOperatorA] = useState([]);
  const [unaryOpFlag, setUnaryOpFlag] = useState(false);
  const [inputArr, setInputArr] = useState([]);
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
    setDisplayResult(answer | 0);
  };

  const getDigit = (num) => {
    let numVal = oper1 + num;
    setOper1(numVal);
    if (newInput) {
      setInpStr(num);
    } else {
      setInpStr((prev) => prev + num);
    }
    setOperFlag(false);
    setNewInput(false);
  };

  const handleOperator = (op) => {
    let tnum = 0;
    let tInputArr = inputArr;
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
      if (typeof tnum != 'number') {
        tnum = 0;
      }
    }

    //console.log('tnum: ', tnum);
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
    let val = evaluate_Operator(op, tnum);
    let opSymbol = operation_symbol(op, tnumRepresent);
    //console.log('val: ', val);
    let tEval = evalStr;

    if (!unaryOpFlag && op.type === Binary) {
      tEval += val;
    }
    tEval += opSymbol;
    //console.log('tEval:');
    //console.log(tEval);
    setEvalStr(tEval);
    setInpStr(tEval);

    if (op.type === Unary) {
      tInputArr.push(val);
    } else if (op.type === Binary) {
      if (!unaryOpFlag) {
        tInputArr.push(val);
      }
      tInputArr.push(op);
    }

    //console.log('tInputArr:');
    //console.log(tInputArr);
    setInputArr(tInputArr);
    if (op.type === Binary) {
      // if binary operator, new value expected, so empty old value
      setOper1('');
      setUnaryOpFlag(false);
    } else if (op.type === Unary) {
      // if unary operator, set operand value to operated value
      setOper1(val.toString());
      setUnaryOpFlag(true);
    }

    setOperFlag(true);
    setNewInput(false);
  };

  const handleCalculate = () => {
    let latest_operand = 0; // = operA;

    if (!operFlag) {
      latest_operand = Number(oper1);
      //console.log('latest_operand: ', latest_operand);
    }

    //let tInputArr = [...inputArr, latest_operand];
    let tInputArr = [...inputArr];
    if (!unaryOpFlag) {
      tInputArr = [...tInputArr, latest_operand];
    }
    //console.log('Input array');
    //console.log(tInputArr);

    let answer = EvaluateExpression(tInputArr);
    //console.log(`Answer : ${answer}`);

    if (mode === BIN) {
      setDisplayResult((answer >>> 0).toString(2));
    } else if (mode === HEXA) {
      let t = (answer >>> 0).toString(16);
      //console.log(t);
      setDisplayResult(HexaFormat(t));
    } else if (mode === DEC) {
      setDisplayResult(answer | 0);
    }

    setNewInput(true);
    setResult(answer);
    setOper1('');
    setOperA([]);
    setOperFlag(false);
    setOperator('');
    setOperatorA([]);
    setEvalStr('');
    setInputArr([]);
    setUnaryOpFlag(false);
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
        <button className="btn" onClick={() => handleOperator(and)}>
          and
        </button>
        <button className="btn" onClick={() => handleOperator(or)}>
          or
        </button>
        <button className="btn" onClick={() => handleOperator(not)}>
          not
        </button>
        <button className="btn" onClick={() => handleOperator(xor)}>
          xor
        </button>

        <button
          className={clsx('btn', !isHexa && 'btn-disable')}
          disabled={mode !== HEXA}
          onClick={() => getDigit('B')}
        >
          B
        </button>
        <button className="btn" onClick={() => handleOperator(nor)}>
          nor
        </button>
        <button className="btn" onClick={() => handleOperator(nand)}>
          nand
        </button>
        <button className="btn" onClick={() => handleOperator(divide)}>
          /
        </button>
        <button className="btn" onClick={() => handleOperator(multiply)}>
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
        <button className="btn" onClick={() => handleOperator(subtract)}>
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
        <button className="btn" onClick={() => handleOperator(add)}>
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
        <button className="btn" onClick={() => handleOperator(mod)}>
          %
        </button>
      </div>
    </div>
  );
}
