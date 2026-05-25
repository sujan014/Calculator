import { clsx } from 'clsx';
import { useState } from 'react';
import '../css/scientific.css';
import {
  absolute,
  add,
  Binary,
  cos,
  cosec,
  cot,
  divide,
  E,
  exp,
  factorial,
  inverse,
  ln,
  log,
  mod,
  multiply,
  negate,
  Pi,
  pow,
  sec,
  sin,
  square,
  square_root,
  subtract,
  tan,
  ten_pow,
  Unary,
} from '../utils/operands';
import {
  evaluate_Operator,
  EvaluateExpression,
  operation_symbol,
} from '../utils/util';

export default function Scientific() {
  const [oper1, setOper1] = useState('');
  const [operA, setOperA] = useState([]);
  const [result, setResult] = useState(0);
  const [operator, setOperator] = useState('');
  const [operatorA, setOperatorA] = useState([]);
  const [unaryOpFlag, setUnaryOpFlag] = useState(false);
  const [inputArr, setInputArr] = useState([]);
  const [operFlag, setOperFlag] = useState(false);
  const [evalStr, setEvalStr] = useState('');
  const [inpStr, setInpStr] = useState('');
  const [newInput, setNewInput] = useState(true);
  const [constValue, setConstValue] = useState(false); // flag to check if previous value entered is const like Pi, e.

  const getDigit = (num) => {
    if (num === Pi || num === E) {
      setConstValue(true);

      setOper1(num);
      if (newInput) {
        setInpStr(num);
      } else {
        const replace_index = inpStr.lastIndexOf(oper1);
        let replaced_inpStr = inpStr.slice(0, replace_index) + num.toString();
        setInpStr(replaced_inpStr);
      }
    } else {
      if (constValue) {
        setConstValue(false);
        const replace_index = inpStr.lastIndexOf(oper1);
        let replaced_inpStr = inpStr.slice(0, replace_index) + num.toString();
        setInpStr(replaced_inpStr);
        setOper1(num);
      } else {
        let numVal = oper1 + num;
        setOper1(numVal);
        //setOperFlag(false);
        if (newInput) {
          setInpStr(num);
        } else {
          setInpStr((prev) => prev + num);
        }
      }
    }
    setOperFlag(false);
    setNewInput(false);
  };

  const handleOperator = (op) => {
    console.log('***** operator handle *****');
    let tnum = 0;
    let tInputArr = inputArr;
    setNewInput(false);
    if (newInput) {
      tnum = result;
      //tInputArr.push(tnum);
    } else {
      tnum = Number(oper1);
      if (typeof tnum != 'number') {
        tnum = 0;
      }
    }
    console.log('tnum: ', tnum);

    let val = evaluate_Operator(op, tnum);
    let opSymbol = operation_symbol(op, tnum);

    //const tEval = evalStr + tnum + op;
    let tEval = evalStr;
    if (!unaryOpFlag && op.type === Binary) {
      tEval += val;
    }
    tEval += opSymbol;
    console.log('tEval:');
    console.log(tEval);
    setEvalStr(tEval);
    setInpStr(tEval);

    setOperFlag(true);

    if (op.type === Unary) {
      tInputArr.push(val);
    } else if (op.type === Binary) {
      if (!unaryOpFlag) {
        tInputArr.push(val);
      }
      tInputArr.push(op);
    }
    console.log('tInputArr:');
    console.log(tInputArr);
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
  };

  const handleBackKey = () => {
    let tempStr = inpStr;
    let tempInpArr = inputArr;

    if (inpStr.length) {
      const lastItem = inpStr.at(-1);
      if (typeof lastItem === 'number') {
        // number truncate
        const truncNumber = Math.trunc(lastItem / 10);
        const truncStr = truncNumber.toString();
        let lastNumberIndex = tempStr.lastIndexOf(truncStr);
        const newStr = inpStr.slice(0, lastNumberIndex) + truncStr();
        setInpStr(newStr);
        setInputArr((prev) => {
          const tr = prev.slice(0, -1);
          return [...tr, truncNumber];
        });
        // check unary operator here
      } else {
        // binary number truncate
      }
    } else {
      // code
    }
    // //******* Method below is very limiting ********
    // if (operFlag) {
    //   // delete last operator
    // } else if (constValue) {
    //   // delete last constant value
    // } else {
    //   // delete last number digit
    //   let tempOper = oper1;
    //   tempOper = tempOper.slice(0, tempOper.length - 1);
    //   tempStr = tempStr.slice(0, tempStr.length - 1);
    //   console.log('tempStr: ', tempStr);
    //   setInpStr(tempStr);
    //   setOper1(tempOper);
    // }
  };

  const handleCalculate = async () => {
    let latest_operand = 0; // = operA;

    if (!operFlag) {
      latest_operand = Number(oper1);
      console.log('latest_operand: ', latest_operand);
    }

    //let tInputArr = [...inputArr, latest_operand];
    let tInputArr = [...inputArr];
    if (!unaryOpFlag) {
      tInputArr = [...tInputArr, latest_operand];
    }
    console.log('Input array');
    console.log(tInputArr);
    let answer = EvaluateExpression(tInputArr);
    setNewInput(true);
    setResult(answer);
    setOper1('');
    setOperA([]);
    setOperFlag(false);
    setOperator('');
    setOperatorA([]);
    setEvalStr('');
    setInputArr([]);
    setConstValue(false);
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
    setInputArr([]);
    setConstValue(false);
  };

  return (
    <div className="scientific">
      <div className="input_view">
        <label>{inpStr}</label>
      </div>
      <div className="output_view">
        <label>{result}</label>
      </div>

      <div className="trig_layout">
        <button className="btn trig-btn" onClick={() => handleOperator(sin)}>
          sin
        </button>
        <button className="btn trig-btn" onClick={() => handleOperator(cos)}>
          cos
        </button>
        <button className="btn trig-btn" onClick={() => handleOperator(tan)}>
          tan
        </button>
        <button className="btn trig-btn" onClick={() => handleOperator(cot)}>
          cot
        </button>
        <button className="btn trig-btn" onClick={() => handleOperator(sec)}>
          sec
        </button>
        <button className="btn trig-btn" onClick={() => handleOperator(cosec)}>
          csc
        </button>
      </div>
      <div className="scientific_layout">
        {/* <button className="btn">fu</button> */}
        <button className="btn" onClick={() => handleOperator(square)}>
          x2
        </button>
        <button className="btn" onClick={() => getDigit(Pi)}>
          π
        </button>
        <button className="btn" onClick={() => getDigit(E)}>
          e
        </button>

        <button className="btn clear_bt" onClick={AC}>
          AC
        </button>
        {/* <button className="btn" onClick={handleBackKey}>
          ←
        </button> */}

        <button className="btn" onClick={() => handleOperator(inverse)}>
          1/x
        </button>

        <button className="btn" onClick={() => handleOperator(absolute)}>
          |x|
        </button>
        <button className="btn" onClick={() => handleOperator(exp)}>
          exp
        </button>

        <button className="btn" onClick={() => handleOperator(mod)}>
          %
        </button>
        <button className="btn" onClick={() => handleOperator(square_root)}>
          √x
        </button>
        <button className="btn">{'('}</button>
        <button className="btn">{')'}</button>
        <button className="btn" onClick={() => handleOperator(factorial)}>
          n!
        </button>
        <button className="btn" onClick={() => handleOperator(divide)}>
          /
        </button>

        <button className="btn" onClick={() => handleOperator(pow)}>
          x^y
        </button>
        <button className="btn" onClick={() => getDigit('7')}>
          7
        </button>
        <button className="btn" onClick={() => getDigit('8')}>
          8
        </button>
        <button className="btn" onClick={() => getDigit('9')}>
          9
        </button>
        <button className="btn" onClick={() => handleOperator(multiply)}>
          X
        </button>

        <button className="btn" onClick={() => handleOperator(ten_pow)}>
          10^x
        </button>
        <button className="btn" onClick={() => getDigit('4')}>
          4
        </button>
        <button className="btn" onClick={() => getDigit('5')}>
          5
        </button>
        <button className="btn" onClick={() => getDigit('6')}>
          6
        </button>
        <button className="btn" onClick={() => handleOperator(subtract)}>
          -
        </button>

        <button className="btn" onClick={() => handleOperator(log)}>
          log
        </button>
        <button className="btn" onClick={() => getDigit('1')}>
          1
        </button>
        <button className="btn" onClick={() => getDigit('2')}>
          2
        </button>
        <button className="btn" onClick={() => getDigit('3')}>
          3
        </button>
        <button className="btn" onClick={() => handleOperator(add)}>
          +
        </button>
        <button className="btn equalTo_bt" onClick={handleCalculate}>
          =
        </button>
        <button className="btn" onClick={() => handleOperator(negate)}>
          +/-
        </button>
        <button className="btn" onClick={() => getDigit('0')}>
          0
        </button>
        <button className="btn">.</button>
        <button className="btn" onClick={() => handleOperator(ln)}>
          ln
        </button>
      </div>
    </div>
  );
}
