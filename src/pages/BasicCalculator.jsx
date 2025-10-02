import React, { useState } from 'react';

export default function BasicCalculator() {
  const [num1, setNum1] = useState('');
  const [num2, setNum2] = useState('');
  const [result, setResult] = useState(null);

  const handleAddition = () => {
    setResult(parseFloat(num1) + parseFloat(num2));
  };

  const handleSubtraction = () => {
    setResult(parseFloat(num1) - parseFloat(num2));
  };

  const handleMultiplication = () => {
    setResult(parseFloat(num1) * parseFloat(num2));
  };

  const handleDivision = () => {
    if (parseFloat(num2) !== 0) {
      setResult(parseFloat(num1) / parseFloat(num2));
    } else {
      setResult('Error: Division by zero');
    }
  };

  return (
    <div style={{
      fontFamily: 'Arial, sans-serif',
      textAlign: 'center',
      margin: '20px auto',
      maxWidth: '400px',
      padding: '20px',
      border: '1px solid #ccc',
      borderRadius: '8px',
      boxShadow: '0 4px 8px rgba(0, 0, 0, 0.2)',
    }}>
      <h1 style={{
        fontSize: '24px',
        color: '#333',
        marginBottom: '10px',
      }}>Basic Calculator</h1>
      <p style={{
        fontSize: '16px',
        color: '#333',
        marginBottom: '20px',
      }}>Perform basic arithmetic operations here.</p>
      <input
        type="number"
        value={num1}
        onChange={(e) => setNum1(e.target.value)}
        placeholder="Enter first number"
        style={{
          padding: '10px',
          marginBottom: '10px',
          width: '100%',
          borderRadius: '4px',
          border: '1px solid #ccc',
        }}
      />
      <input
        type="number"
        value={num2}
        onChange={(e) => setNum2(e.target.value)}
        placeholder="Enter second number"
        style={{
          padding: '10px',
          marginBottom: '20px',
          width: '100%',
          borderRadius: '4px',
          border: '1px solid #ccc',
        }}
      />
      <div>
        <button onClick={handleAddition} style={{
          padding: '10px 15px',
          margin: '5px',
          backgroundColor: '#32CD32',
          color: '#fff',
          border: 'none',
          borderRadius: '4px',
          cursor: 'pointer',
          fontSize: '14px',
        }}>Add</button>
        <button onClick={handleSubtraction} style={{
          padding: '10px 15px',
          margin: '5px',
          backgroundColor: '#32CD32',
          color: '#fff',
          border: 'none',
          borderRadius: '4px',
          cursor: 'pointer',
          fontSize: '14px',
        }}>Subtract</button>
        <button onClick={handleMultiplication} style={{
          padding: '10px 15px',
          margin: '5px',
          backgroundColor: '#32CD32',
          color: '#fff',
          border: 'none',
          borderRadius: '4px',
          cursor: 'pointer',
          fontSize: '14px',
        }}>Multiply</button>
        <button onClick={handleDivision} style={{
          padding: '10px 15px',
          margin: '5px',
          backgroundColor: '#32CD32',
          color: '#fff',
          border: 'none',
          borderRadius: '4px',
          cursor: 'pointer',
          fontSize: '14px',
        }}>Divide</button>
      </div>
      {result !== null && <h2 style={{
        fontSize: '20px',
        color: '#333',
        marginTop: '20px',
      }}>Result: {result}</h2>}
    </div>
  );
}


 