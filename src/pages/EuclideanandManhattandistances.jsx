import React, { useState } from "react";

export default function EuclideanandManhattandistances() {
  const [point1, setPoint1] = useState({ x: 0, y: 0 });
  const [point2, setPoint2] = useState({ x: 0, y: 0 });
  const [euclidean, setEuclidean] = useState(0);
  const [manhattan, setManhattan] = useState(0);

  const handleChange = (e) => {
    const { name, value } = e.target;
    const [point, axis] = name.split("_");
    if (point === "point1") {
      setPoint1({ ...point1, [axis]: parseFloat(value) });
    } else {
      setPoint2({ ...point2, [axis]: parseFloat(value) });
    }
  };

  const calculateDistances = () => {
    const dx = point2.x - point1.x;
    const dy = point2.y - point1.y;
    const euclideanDistance = Math.sqrt(dx * dx + dy * dy);
    const manhattanDistance = Math.abs(dx) + Math.abs(dy);

    setEuclidean(euclideanDistance.toFixed(2));
    setManhattan(manhattanDistance.toFixed(2));
  };

  const containerStyle = {
    maxWidth: "700px",
    margin: "30px auto",
    padding: "20px",
    backgroundColor: "#f9f9f9",
    borderRadius: "8px",
    boxShadow: "0 4px 6px rgba(0, 0, 0, 0.1)",
    fontFamily: "Arial, sans-serif",
  };

  const titleStyle = {
    textAlign: "center",
    color: "#2196F3",
    fontSize: "40px",
    marginBottom: "10px",
  };

  const inputStyle = {
    margin: "5px 0",
    padding: "8px",
    width: "calc(100% - 20px)",
    border: "1px solid #ccc",
    borderRadius: "4px",
  };

  const buttonStyle = {
    display: "block",
    width: "100%",
    padding: "10px",
    backgroundColor: "#2196F3",
    color: "white",
    border: "none",
    borderRadius: "5px",
    fontSize: "16px",
    cursor: "pointer",
    marginTop: "20px",
  };

  const resultStyle = {
    marginTop: "10px",
    padding: "10px",
    border: "1px solid #ddd",
    backgroundColor: "#ffffff",
    borderRadius: "4px",
  };

  return (
    <div style={containerStyle}>
      <h1 style={titleStyle}>Euclidean & Manhattan Distance Calculator</h1>
      <p>Enter coordinates and calculate distances.</p>
      <div>
        <label>
          Point 1 X:
          <input
            type="number"
            name="point1_x"
            value={point1.x}
            onChange={handleChange}
            style={inputStyle}
          />
        </label>
        <label>
          Point 1 Y:
          <input
            type="number"
            name="point1_y"
            value={point1.y}
            onChange={handleChange}
            style={inputStyle}
          />
        </label>
        <label>
          Point 2 X:
          <input
            type="number"
            name="point2_x"
            value={point2.x}
            onChange={handleChange}
            style={inputStyle}
          />
        </label>
        <label>
          Point 2 Y:
          <input
            type="number"
            name="point2_y"
            value={point2.y}
            onChange={handleChange}
            style={inputStyle}
          />
        </label>
      </div>
      <button style={buttonStyle} onClick={calculateDistances}>
        Calculate
      </button>
      <div>
        <div style={resultStyle}>Euclidean Distance: {euclidean}</div>
        <div style={resultStyle}>Manhattan Distance: {manhattan}</div>
      </div>
    </div>
  );
}


 