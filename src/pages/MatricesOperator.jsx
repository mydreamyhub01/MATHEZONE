import React, { useState } from 'react';
import * as math from 'mathjs';

function MatricesOperator() {
  const [size, setSize] = useState(2); // Matrix size (up to 4x4)
  const [matrix1, setMatrix1] = useState(Array(2).fill().map(() => Array(2).fill(0)));
  const [matrix2, setMatrix2] = useState(Array(2).fill().map(() => Array(2).fill(0)));
  const [result, setResult] = useState(Array(2).fill().map(() => Array(2).fill(0)));
  const [determinant1, setDeterminant1] = useState(null);
  const [determinant2, setDeterminant2] = useState(null);
  const [inverse1, setInverse1] = useState(null);
  const [inverse2, setInverse2] = useState(null);
  const [rank1, setRank1] = useState(null);
  const [rank2, setRank2] = useState(null);

  // Adjust matrix size
  const adjustMatrixSize = (newSize) => {
    setSize(newSize);
    const createMatrix = (size) => Array(size).fill().map(() => Array(size).fill(0));
    setMatrix1(createMatrix(newSize));
    setMatrix2(createMatrix(newSize));
    setResult(createMatrix(newSize));
  };

  // Update matrix values
  const handleMatrixChange = (matrix, index, row, col, value) => {
    const newMatrix = matrix.map((r, i) =>
      i === row ? r.map((c, j) => (j === col ? parseFloat(value) || 0 : c)) : r
    );
    if (index === 1) setMatrix1(newMatrix);
    if (index === 2) setMatrix2(newMatrix);
  };

  // Perform addition
  const performAddition = () => {
    const newResult = matrix1.map((row, i) =>
      row.map((val, j) => val + matrix2[i][j])
    );
    setResult(newResult);
  };

  // Perform multiplication
  const performMultiplication = () => {
    const newResult = Array(size).fill().map(() => Array(size).fill(0));
    for (let i = 0; i < size; i++) {
      for (let j = 0; j < size; j++) {
        for (let k = 0; k < size; k++) {
          newResult[i][j] += matrix1[i][k] * matrix2[k][j];
        }
      }
    }
    setResult(newResult);
  };

  // Calculate determinant using math.js
  const calculateDeterminant = (matrix) => {
    return math.det(matrix);
  };

  // Calculate inverse using math.js
  const calculateInverse = (matrix) => {
    try {
      return math.inv(matrix);
    } catch (error) {
      return 'Not invertible';
    }
  };

  // Calculate rank using math.js
  const calculateRank = (matrix) => {
    return math.rank(matrix);
  };

  // Calculate results
  const calculateResults = () => {
    setDeterminant1(calculateDeterminant(matrix1));
    setDeterminant2(calculateDeterminant(matrix2));

    setInverse1(calculateInverse(matrix1));
    setInverse2(calculateInverse(matrix2));

    setRank1(calculateRank(matrix1));
    setRank2(calculateRank(matrix2));
  };

  const containerStyle = {
    maxWidth: '800px',
    margin: '30px auto',
    padding: '20px',
    borderRadius: '10px',
    background: 'linear-gradient(135deg, #3498db, #2ecc71)',
    boxShadow: '0 4px 6px rgba(0, 0, 0, 0.3)',
    textAlign: 'center',
    color: '#fff',
    fontFamily: 'Arial, sans-serif',
  };

  const sectionStyle = {
    margin: '20px 0',
    padding: '15px',
    borderRadius: '8px',
    background: 'linear-gradient(135deg, #9b59b6, #8e44ad)',
    boxShadow: '0 2px 4px rgba(0, 0, 0, 0.2)',
  };

  const inputStyle = {
    margin: '5px',
    padding: '8px',
    width: '60px',
    textAlign: 'center',
    border: '1px solid #ddd',
    borderRadius: '5px',
    boxShadow: '0 2px 4px rgba(0, 0, 0, 0.1)',
    outline: 'none',
  };

  const buttonStyle = {
    margin: '10px',
    padding: '10px 20px',
    borderRadius: '5px',
    border: 'none',
    background: 'linear-gradient(135deg, #e74c3c, #e67e22)',
    color: '#fff',
    cursor: 'pointer',
    boxShadow: '0 4px 6px rgba(0, 0, 0, 0.3)',
    transition: 'background 0.3s ease',
  };

  const buttonHoverStyle = {
    background: 'linear-gradient(135deg, #e67e22, #f1c40f)',
  };

  return (
    <div style={containerStyle}>
      <h1 style={{ fontSize: '2.5rem', marginBottom: '20px' }}>Matrices Operator</h1>

      <div style={sectionStyle}>
        <h2>Set Matrix Size (1 to 4)</h2>
        <input
          type="number"
          min="1"
          max="4"
          value={size}
          onChange={(e) => adjustMatrixSize(parseInt(e.target.value))}
          style={inputStyle}
        />
      </div>

      <div style={sectionStyle}>
        <h2>Matrix 1</h2>
        {matrix1.map((row, i) => (
          <div key={i}>
            {row.map((val, j) => (
              <input
                key={`matrix1-${i}-${j}`}
                type="number"
                value={val}
                onChange={(e) => handleMatrixChange(matrix1, 1, i, j, e.target.value)}
                style={inputStyle}
              />
            ))}
          </div>
        ))}
        {determinant1 !== null && <p>Determinant of Matrix 1: {determinant1}</p>}
        {inverse1 && <p>Inverse of Matrix 1: {JSON.stringify(inverse1)}</p>}
        {rank1 !== null && <p>Rank of Matrix 1: {rank1}</p>}
      </div>

      <div style={sectionStyle}>
        <h2>Matrix 2</h2>
        {matrix2.map((row, i) => (
          <div key={i}>
            {row.map((val, j) => (
              <input
                key={`matrix2-${i}-${j}`}
                type="number"
                value={val}
                onChange={(e) => handleMatrixChange(matrix2, 2, i, j, e.target.value)}
                style={inputStyle}
              />
            ))}
          </div>
        ))}
        {determinant2 !== null && <p>Determinant of Matrix 2: {determinant2}</p>}
        {inverse2 && <p>Inverse of Matrix 2: {JSON.stringify(inverse2)}</p>}
        {rank2 !== null && <p>Rank of Matrix 2: {rank2}</p>}
      </div>

      <div style={sectionStyle}>
        <h2>Operations</h2>
        <button
          onClick={performAddition}
          style={{ ...buttonStyle }}
          onMouseEnter={(e) => (e.target.style.background = buttonHoverStyle.background)}
          onMouseLeave={(e) => (e.target.style.background = buttonStyle.background)}
        >
          Addition
        </button>
        <button
          onClick={performMultiplication}
          style={{ ...buttonStyle }}
          onMouseEnter={(e) => (e.target.style.background = buttonHoverStyle.background)}
          onMouseLeave={(e) => (e.target.style.background = buttonStyle.background)}
        >
          Multiplication
        </button>
        <button
          onClick={calculateResults}
          style={{ ...buttonStyle }}
          onMouseEnter={(e) => (e.target.style.background = buttonHoverStyle.background)}
          onMouseLeave={(e) => (e.target.style.background = buttonStyle.background)}
        >
          Calculate Determinants, Inverses
        </button>
      </div>

      <div style={sectionStyle}>
        <h2>Result</h2>
        {result.map((row, i) => (
          <div key={i}>
            {row.map((val, j) => (
              <span key={`result-${i}-${j}`}>{val} </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

export default MatricesOperator;








 