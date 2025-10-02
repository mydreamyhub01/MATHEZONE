import React, { useState } from 'react';

function ComplexNumberOperators() {
  const [real1, setReal1] = useState(0);
  const [imag1, setImag1] = useState(0);
  const [real2, setReal2] = useState(0);
  const [imag2, setImag2] = useState(0);

  const modulus = (real, imag) => Math.sqrt(real ** 2 + imag ** 2);
  const argument = (real, imag) => Math.atan2(imag, real);
  const addComplex = (r1, i1, r2, i2) => ({ real: r1 + r2, imag: i1 + i2 });
  const subtractComplex = (r1, i1, r2, i2) => ({ real: r1 - r2, imag: i1 - i2 });
  const multiplyComplex = (r1, i1, r2, i2) => ({
    real: r1 * r2 - i1 * i2,
    imag: r1 * i2 + i1 * r2,
  });
  const angleBetween = (r1, i1, r2, i2) => {
    const dotProduct = r1 * r2 + i1 * i2;
    const mod1 = modulus(r1, i1);
    const mod2 = modulus(r2, i2);
    return Math.acos(dotProduct / (mod1 * mod2));
  };

  const complex1Modulus = modulus(real1, imag1);
  const complex1Argument = argument(real1, imag1);
  const complex2Modulus = modulus(real2, imag2);
  const complex2Argument = argument(real2, imag2);
  const addition = addComplex(real1, imag1, real2, imag2);
  const subtraction = subtractComplex(real1, imag1, real2, imag2);
  const multiplication = multiplyComplex(real1, imag1, real2, imag2);
  const angle = angleBetween(real1, imag1, real2, imag2);

  // Inline styles for minimal CSS
  const containerStyle = {
    fontFamily: 'Arial, sans-serif',
    padding: '20px',
    maxWidth: '600px',
    margin: 'auto',
    border: '1px solid #ccc',
    borderRadius: '8px',
    backgroundColor: '#f9f9f9',
  };
  const inputStyle = {
    margin: '5px 0',
    padding: '8px',
    fontSize: '14px',
    width: '100%',
    borderRadius: '4px',
    border: '1px solid #ccc',
  };
  const labelStyle = { display: 'block', marginBottom: '10px' };
  const resultStyle = { margin: '10px 0', fontWeight: 'bold' };

  return (
    <div style={containerStyle}>
      <h1>Complex Number Operators</h1>
      <p>Perform operations on complex numbers here!</p>

      <div>
        <h2>Input Complex Numbers</h2>
        <div>
          <label style={labelStyle}>
            Complex Number 1 - Real Part:
            <input
              type="number"
              value={real1}
              onChange={(e) => setReal1(parseFloat(e.target.value))}
              style={inputStyle}
            />
          </label>
          <label style={labelStyle}>
            Complex Number 1 - Imaginary Part:
            <input
              type="number"
              value={imag1}
              onChange={(e) => setImag1(parseFloat(e.target.value))}
              style={inputStyle}
            />
          </label>
        </div>
        <div>
          <label style={labelStyle}>
            Complex Number 2 - Real Part:
            <input
              type="number"
              value={real2}
              onChange={(e) => setReal2(parseFloat(e.target.value))}
              style={inputStyle}
            />
          </label>
          <label style={labelStyle}>
            Complex Number 2 - Imaginary Part:
            <input
              type="number"
              value={imag2}
              onChange={(e) => setImag2(parseFloat(e.target.value))}
              style={inputStyle}
            />
          </label>
        </div>
      </div>

      <div>
        <h2>Results</h2>
        <p style={resultStyle}>Complex Number 1 Modulus: {complex1Modulus.toFixed(2)}</p>
        <p style={resultStyle}>Complex Number 1 Argument: {complex1Argument.toFixed(2)} radians</p>
        <p style={resultStyle}>Complex Number 2 Modulus: {complex2Modulus.toFixed(2)}</p>
        <p style={resultStyle}>Complex Number 2 Argument: {complex2Argument.toFixed(2)} radians</p>
        <p style={resultStyle}>Addition: {addition.real} + {addition.imag}i</p>
        <p style={resultStyle}>Subtraction: {subtraction.real} + {subtraction.imag}i</p>
        <p style={resultStyle}>Multiplication: {multiplication.real} + {multiplication.imag}i</p>
        <p style={resultStyle}>Angle Between: {angle.toFixed(2)} radians</p>
      </div>
    </div>
  );
}

export default ComplexNumberOperators;


 