import { useState } from 'react';
import '../css/basic.css';

export default function Basic() {
  const [oper1, setOper1] = useState('');
  const [operA, setOperA] = useState([]);
  const [result, setResult] = useState(0);
  const [operator, setOperator] = useState('');
  const [operatorA, setOperatorA] = useState([]);
  const [operFlag, setOperFlag] = useState(false);
  const [evalStr, setEvalStr] = useState('');
  const [inpStr, setInpStr] = useState('');
  const [newInput, setNewInput] = useState(true);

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
  };

  const handleOperator = (op) => {
    let tnum = 0;
    setNewInput(false);
    if (newInput) {
      tnum = result;
    } else {
      tnum = Number(oper1);
      if (typeof tnum != 'number') {
        tnum = 0;
      }
    }
    const tEval = evalStr + tnum + op;
    setEvalStr(tEval);
    setInpStr(tEval);
    setOper1('');
    setOperFlag(true);
    setOperA((prev) => [...prev, tnum]);
    setOperatorA((prev) => [...prev, op]);
  };

  const handleCalculate = () => {
    let operands = operA;
    if (operFlag) {
      operands = [...operands, 0];
    } else {
      operands = [...operands, Number(oper1)];
    }
    //console.log(operands);
    //console.log(operatorA);
    let j = 0;
    let operation = operatorA[0];
    let answer = operands[0];
    for (let i = 1; i < operands.length; i++, j++) {
      operation = operatorA[j];
      switch (operation) {
        case '+':
          answer = answer + operands[i];
          break;
        case '-':
          answer = answer - operands[i];
          break;
        case '*':
          answer = answer * operands[i];
          break;
        case '/':
          answer = answer / operands[i];
          break;
      }
      setNewInput(true);
    }
    //console.log(`Answer : ${answer}`);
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
  };
  return (
    <div className="basic">
      <div className="input_view">
        <label>{inpStr}</label>
      </div>
      <div className="output_view">
        <label>{result}</label>
      </div>

      <div className="basic_layout">
        <button className="btn clear_b" onClick={AC}>
          AC
        </button>
        <button className="btn" onClick={() => handleOperator('/')}>
          /
        </button>
        <button className="btn" onClick={() => handleOperator('*')}>
          X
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
        <button className="btn" onClick={() => handleOperator('-')}>
          -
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
        <button className="btn" onClick={() => handleOperator('+')}>
          +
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
        <button className="btn equalTo_b" onClick={handleCalculate}>
          =
        </button>

        <button className="btn zero" onClick={() => getDigit('0')}>
          0
        </button>
        <button className="btn" onClick={() => getDigit('.')}>
          .
        </button>
      </div>
    </div>
  );
}
