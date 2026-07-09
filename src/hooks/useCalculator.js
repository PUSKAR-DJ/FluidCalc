import { useState } from 'react';

export const useCalculator = () => {
  const [isScientific, setIsScientific] = useState(false);
  const [displayValue, setDisplayValue] = useState('0');
  const [operator, setOperator] = useState(null);
  const [prevValue, setPrevValue] = useState(null);
  const [equation, setEquation] = useState('');
  const [shouldResetDisplay, setShouldResetDisplay] = useState(false);
  const [history, setHistory] = useState([]);

  const factorial = (n) => {
    if (n < 0 || !Number.isInteger(n)) return 'Error';
    if (n > 170) return 'Error';
    if (n === 0 || n === 1) return 1;
    let result = 1;
    for (let i = 2; i <= n; i++) {
      result *= i;
    }
    return result;
  };

  const calculate = (a, b, op) => {
    const numA = parseFloat(a);
    const numB = parseFloat(b);
    if (isNaN(numA) || isNaN(numB)) return 0;
    
    switch (op) {
      case '+':
        return numA + numB;
      case '-':
        return numA - numB;
      case '×':
        return numA * numB;
      case '÷':
        return numB === 0 ? 'Error' : numA / numB;
      case '^':
        return Math.pow(numA, numB);
      default:
        return numB;
    }
  };

  const formatResult = (num) => {
    if (typeof num === 'string') return num;
    if (isNaN(num) || !isFinite(num)) return 'Error';

    const str = num.toString();
    if (str.length > 9) {
      if (Math.abs(num) >= 1e9 || (Math.abs(num) < 1e-4 && num !== 0)) {
        return num.toExponential(4);
      }
      
      const integerPartLength = Math.floor(Math.abs(num)).toString().length;
      const precision = 8 - integerPartLength;
      if (precision > 0) {
        const fixed = num.toFixed(precision);
        return parseFloat(fixed).toString();
      } else {
        return Math.round(num).toString();
      }
    }
    return str;
  };

  // Safe Math Expression Evaluator for Scientific Mode
  const evaluateExpression = (expr) => {
    try {
      // 1. Map symbols to JavaScript mathematical symbols
      let jsExpr = expr
        .replace(/×/g, '*')
        .replace(/÷/g, '/')
        .replace(/π/g, 'Math.PI')
        .replace(/e/g, 'Math.E')
        .replace(/²/g, '**2')
        .replace(/\^/g, '**');

      // 2. Map scientific operators to Math equivalent
      jsExpr = jsExpr
        .replace(/sin\(/g, 'Math.sin(')
        .replace(/cos\(/g, 'Math.cos(')
        .replace(/tan\(/g, 'Math.tan(')
        .replace(/ln\(/g, 'Math.log(')
        .replace(/log10\(/g, 'Math.log10(')
        .replace(/√\(/g, 'Math.sqrt(')
        .replace(/abs\(/g, 'Math.abs(');

      // 3. Map factorial call (e.g. 5! -> factorial(5))
      jsExpr = jsExpr.replace(/(\d+(\.\d+)?|\bMath\.PI\b|\bMath\.E\b)!/g, (match, p1) => {
        return `factorial(${p1})`;
      });

      // 4. Sanitize to prevent malicious code injection
      const allowedTokens = [
        /Math\.sin/g, /Math\.cos/g, /Math\.tan/g, /Math\.log10/g, /Math\.log/g, /Math\.sqrt/g, /Math\.abs/g,
        /Math\.PI/g, /Math\.E/g, /factorial/g,
        /\d+/g, /[\+\-\*\/\(\)\.\s]/g, /\*\*/g
      ];

      let sanitized = jsExpr;
      allowedTokens.forEach(token => {
        sanitized = sanitized.replace(token, '');
      });

      if (sanitized.trim().length > 0) {
        return 'Error';
      }

      // 5. Evaluate safely
      const evalFunc = new Function('factorial', `return (${jsExpr});`);
      const result = evalFunc(factorial);
      
      if (isNaN(result) || !isFinite(result)) {
        return 'Error';
      }
      return result;
    } catch (err) {
      return 'Error';
    }
  };

  const handleNumber = (numStr) => {
    if (displayValue === 'Error') {
      setDisplayValue(numStr);
      setShouldResetDisplay(false);
      return;
    }

    if (isScientific) {
      if (displayValue === '0' || shouldResetDisplay) {
        setDisplayValue(numStr);
        setShouldResetDisplay(false);
      } else {
        setDisplayValue(displayValue + numStr);
      }
    } else {
      if (shouldResetDisplay) {
        setDisplayValue(numStr);
        setShouldResetDisplay(false);
      } else {
        if (displayValue === '0') {
          setDisplayValue(numStr);
        } else {
          if (displayValue.replace(/[^0-9]/g, '').length < 9) {
            setDisplayValue(displayValue + numStr);
          }
        }
      }
    }
  };

  const handleDecimal = () => {
    if (displayValue === 'Error') {
      setDisplayValue('0.');
      setShouldResetDisplay(false);
      return;
    }

    if (isScientific) {
      if (shouldResetDisplay) {
        setDisplayValue('0.');
        setShouldResetDisplay(false);
      } else {
        // Appends decimal if the last term doesn't already have one
        const terms = displayValue.split(/[\+\-\×\÷\^\(\)]/);
        const lastTerm = terms[terms.length - 1];
        if (!lastTerm.includes('.')) {
          setDisplayValue(displayValue + '.');
        }
      }
    } else {
      if (shouldResetDisplay) {
        setDisplayValue('0.');
        setShouldResetDisplay(false);
      } else if (!displayValue.includes('.')) {
        setDisplayValue(displayValue + '.');
      }
    }
  };

  const handleOperator = (nextOperator) => {
    if (displayValue === 'Error') return;

    if (isScientific) {
      if (shouldResetDisplay) {
        setEquation('');
        setShouldResetDisplay(false);
      }
      
      // Append operators
      const lastChar = displayValue.trim().slice(-1);
      const isOperator = ['+', '-', '×', '÷', '^'].includes(lastChar);
      
      if (isOperator) {
        // Overwrite the last operator
        setDisplayValue(displayValue.trim().slice(0, -1) + ` ${nextOperator} `);
      } else {
        setDisplayValue(displayValue + ` ${nextOperator} `);
      }
    } else {
      const currentValue = displayValue;
      if (operator && !shouldResetDisplay) {
        const result = calculate(prevValue, currentValue, operator);
        const formatted = formatResult(result);
        
        if (formatted === 'Error') {
          setDisplayValue('Error');
          setOperator(null);
          setPrevValue(null);
          setEquation('');
        } else {
          setDisplayValue(formatted);
          setPrevValue(formatted);
          setEquation(`${formatted} ${nextOperator}`);
        }
      } else {
        setPrevValue(currentValue);
        setEquation(`${currentValue} ${nextOperator}`);
      }

      setOperator(nextOperator);
      setShouldResetDisplay(true);
    }
  };

  const handleEqual = () => {
    if (isScientific) {
      if (shouldResetDisplay || displayValue === 'Error') return;

      const result = evaluateExpression(displayValue);
      const formatted = formatResult(result);

      setEquation(`${displayValue} =`);
      setDisplayValue(formatted);

      if (formatted !== 'Error') {
        const newHistoryItem = {
          id: Date.now().toString(),
          equation: displayValue,
          result: formatted,
        };
        setHistory(prev => [newHistoryItem, ...prev]);
      }
      setShouldResetDisplay(true);
    } else {
      if (!operator || prevValue === null || shouldResetDisplay) return;

      const currentValue = displayValue;
      const result = calculate(prevValue, currentValue, operator);
      const formatted = formatResult(result);

      const fullEquation = `${prevValue} ${operator} ${currentValue}`;
      setEquation(`${fullEquation} =`);
      setDisplayValue(formatted);
      
      if (formatted !== 'Error') {
        const newHistoryItem = {
          id: Date.now().toString(),
          equation: fullEquation,
          result: formatted,
        };
        setHistory(prev => [newHistoryItem, ...prev]);
      }

      setPrevValue(null);
      setOperator(null);
      setShouldResetDisplay(true);
    }
  };

  const handlePercent = () => {
    if (displayValue === 'Error') return;

    if (isScientific) {
      // In scientific mode, appends % symbol which is equivalent to /100 in math
      setDisplayValue(displayValue + '%');
    } else {
      const num = parseFloat(displayValue);
      if (!isNaN(num)) {
        const result = num / 100;
        setDisplayValue(formatResult(result));
        setShouldResetDisplay(true);
      }
    }
  };

  const handleSign = () => {
    if (displayValue === 'Error' || displayValue === '0') return;

    if (isScientific) {
      // Simply append a negative sign prefix if starting, or append a minus
      if (displayValue === '0' || shouldResetDisplay) {
        setDisplayValue('-');
        setShouldResetDisplay(false);
      } else {
        setDisplayValue(displayValue + '-');
      }
    } else {
      if (displayValue.startsWith('-')) {
        setDisplayValue(displayValue.substring(1));
      } else {
        setDisplayValue('-' + displayValue);
      }
    }
  };

  const handleClear = () => {
    setDisplayValue('0');
    setShouldResetDisplay(false);
  };

  const handleAllClear = () => {
    setDisplayValue('0');
    setPrevValue(null);
    setOperator(null);
    setEquation('');
    setShouldResetDisplay(false);
  };

  const handleBackspace = () => {
    if (displayValue === 'Error' || displayValue === '0') return;
    if (shouldResetDisplay) {
      setDisplayValue('0');
      setShouldResetDisplay(false);
      return;
    }

    if (isScientific) {
      // Custom deletion for scientific functions (e.g. deleting "sin(" at once)
      const fnPatterns = [/sin\($/, /cos\($/, /tan\($/, /log10\($/, /ln\($/, /abs\($/, /√\($/];
      let nextValue = displayValue.trim();
      let matched = false;

      for (const pat of fnPatterns) {
        if (pat.test(nextValue)) {
          nextValue = nextValue.replace(pat, '');
          matched = true;
          break;
        }
      }

      if (!matched) {
        nextValue = nextValue.slice(0, -1);
      }

      nextValue = nextValue.trim();
      if (nextValue === '') {
        nextValue = '0';
      }
      setDisplayValue(nextValue);
    } else {
      if (displayValue.length > 1) {
        let nextValue = displayValue.slice(0, -1);
        if (nextValue === '-' || nextValue === '') {
          nextValue = '0';
        }
        setDisplayValue(nextValue);
      } else {
        setDisplayValue('0');
      }
    }
  };

  const handleUnaryOperator = (unaryOp) => {
    if (displayValue === 'Error') return;

    if (isScientific) {
      if (shouldResetDisplay) {
        setEquation('');
        setShouldResetDisplay(false);
      }

      let appendStr = '';
      switch (unaryOp) {
        case 'sin':
        case 'cos':
        case 'tan':
        case 'ln':
        case 'abs':
          appendStr = `${unaryOp}(`;
          break;
        case 'log':
          appendStr = 'log10(';
          break;
        case 'sqrt':
          appendStr = '√(';
          break;
        case 'sqr':
          appendStr = '²';
          break;
        case 'fact':
          appendStr = '!';
          break;
        case 'recip':
          appendStr = '1÷(';
          break;
        default:
          return;
      }

      if (displayValue === '0') {
        setDisplayValue(appendStr);
      } else {
        setDisplayValue(displayValue + appendStr);
      }
    } else {
      const num = parseFloat(displayValue);
      if (isNaN(num)) return;

      let result;
      let equationLabel = '';

      switch (unaryOp) {
        case 'sin':
          result = Math.sin(num);
          equationLabel = `sin(${displayValue})`;
          break;
        case 'cos':
          result = Math.cos(num);
          equationLabel = `cos(${displayValue})`;
          break;
        case 'tan':
          result = Math.tan(num);
          equationLabel = `tan(${displayValue})`;
          break;
        case 'ln':
          result = num <= 0 ? 'Error' : Math.log(num);
          equationLabel = `ln(${displayValue})`;
          break;
        case 'log':
          result = num <= 0 ? 'Error' : Math.log10(num);
          equationLabel = `log10(${displayValue})`;
          break;
        case 'sqr':
          result = num * num;
          equationLabel = `sqr(${displayValue})`;
          break;
        case 'sqrt':
          result = num < 0 ? 'Error' : Math.sqrt(num);
          equationLabel = `√(${displayValue})`;
          break;
        case 'recip':
          result = num === 0 ? 'Error' : 1 / num;
          equationLabel = `1/(${displayValue})`;
          break;
        case 'fact':
          result = factorial(num);
          equationLabel = `fact(${displayValue})`;
          break;
        default:
          return;
      }

      const formatted = formatResult(result);
      if (formatted === 'Error') {
        setDisplayValue('Error');
        setEquation('');
      } else {
        setDisplayValue(formatted);
        setEquation(equationLabel);

        const newHistoryItem = {
          id: Date.now().toString(),
          equation: equationLabel,
          result: formatted,
        };
        setHistory(prev => [newHistoryItem, ...prev]);
      }
      setShouldResetDisplay(true);
    }
  };

  const handleConstant = (constName) => {
    let val = '';
    if (constName === 'pi') {
      val = 'π';
    } else if (constName === 'e') {
      val = 'e';
    }

    if (isScientific) {
      if (displayValue === '0' || shouldResetDisplay) {
        setDisplayValue(val);
        setShouldResetDisplay(false);
      } else {
        setDisplayValue(displayValue + val);
      }
    } else {
      let numericVal = constName === 'pi' ? Math.PI : Math.E;
      setDisplayValue(parseFloat(numericVal.toFixed(8)).toString());
      setShouldResetDisplay(false);
    }
  };

  const handleBracket = (bracketType) => {
    if (displayValue === 'Error') return;

    if (isScientific) {
      if (displayValue === '0' || shouldResetDisplay) {
        setDisplayValue(bracketType);
        setShouldResetDisplay(false);
      } else {
        setDisplayValue(displayValue + bracketType);
      }
    }
  };

  const handleRecallHistory = (item) => {
    setDisplayValue(item.result);
    setEquation(item.equation);
    setPrevValue(null);
    setOperator(null);
    setShouldResetDisplay(true);
  };

  const handleClearHistory = () => {
    setHistory([]);
  };

  const toggleScientific = (forceVal) => {
    const nextVal = forceVal !== undefined ? forceVal : !isScientific;
    setIsScientific(nextVal);
    // Reset inputs when switching mode to avoid inconsistent states
    handleAllClear();
  };

  const isAllClear = displayValue === '0' && prevValue === null && operator === null;

  return {
    isScientific,
    displayValue,
    equation,
    isAllClear,
    history,
    handleNumber,
    handleDecimal,
    handleOperator,
    handleEqual,
    handlePercent,
    handleSign,
    handleClear,
    handleAllClear,
    handleBackspace,
    handleUnaryOperator,
    handleConstant,
    handleBracket,
    handleRecallHistory,
    handleClearHistory,
    toggleScientific,
  };
};
