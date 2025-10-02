import React, { useState } from 'react';
import { Line } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  LineElement,
  CategoryScale,
  LinearScale,
  PointElement,
} from 'chart.js';

// Register required components for ChartJS
ChartJS.register(LineElement, CategoryScale, LinearScale, PointElement);

export default function GraphPlotter() {
  const [functionInput, setFunctionInput] = useState("x*x"); // Default function: x^2
  const [dataPoints, setDataPoints] = useState({ x: [], y: [] });

  const handleInputChange = (e) => {
    setFunctionInput(e.target.value);
  };

  const plotGraph = () => {
    try {
      const xValues = [];
      const yValues = [];
      for (let x = -10; x <= 10; x += 0.5) { // Adjust range and increment as needed
        const y = eval(functionInput.replace(/x/g, `(${x})`)); // Replace 'x' with actual value
        xValues.push(x);
        yValues.push(y);
      }
      setDataPoints({ x: xValues, y: yValues });
    } catch (error) {
      alert("Invalid function. Please enter a valid mathematical expression using 'x'.");
    }
  };

  const chartData = {
    labels: dataPoints.x,
    datasets: [
      {
        label: "Graph",
        data: dataPoints.y,
        borderColor: "blue",
        fill: false,
      },
    ],
  };

  const chartOptions = {
    responsive: true,
    plugins: {
      legend: {
        display: true,
      },
    },
    scales: {
      x: {
        title: {
          display: true,
          text: "X-axis",
        },
      },
      y: {
        title: {
          display: true,
          text: "Y-axis",
        },
      },
    },
  };

  return (
    <div style={{
      maxWidth: '800px',
      margin: '30px auto',
      padding: '20px',
      borderRadius: '10px',
      background: 'linear-gradient(135deg, #2ecc71, #1abc9c)', 
      boxShadow: '0 4px 6px rgba(0, 0, 0, 0.3)',
      textAlign: 'center',
      color: '#333'
    }}>
      <h1 style={{
        fontSize: '2.5rem',
        marginBottom: '15px',
        background: 'linear-gradient(90deg, #16a085, #f4d03f)',
        WebkitBackgroundClip: 'text',
        WebkitTextFillColor: 'transparent',
      }}>Graph Plotter</h1>
      <p style={{
        fontSize: '1.2rem',
        marginBottom: '20px',
      }}>Enter a mathematical function to plot its graph.</p>
      <input
        type="text"
        value={functionInput}
        onChange={handleInputChange}
        placeholder="e.g., x*x or Math.sin(x)"
        style={{
          width: '70%',
          padding: '10px',
          margin: '10px 0',
          border: 'none',
          borderRadius: '5px',
          boxShadow: '0 4px 6px rgba(0, 0, 0, 0.2)',
          outline: 'none',
          fontSize: '1rem',
          transition: 'transform 0.2s',
        }}
      />
      <button 
        onClick={plotGraph} 
        style={{
          padding: '10px 20px',
          background: 'linear-gradient(135deg, #e74c3c, #e67e22)',
          border: 'none',
          color: '#fff',
          fontSize: '1rem',
          borderRadius: '5px',
          boxShadow: '0 4px 6px rgba(0, 0, 0, 0.3)',
          cursor: 'pointer',
          transition: 'background 0.3s ease, transform 0.2s ease',
        }}
        onMouseEnter={(e) => e.target.style.transform = 'scale(1.1)'}
        onMouseLeave={(e) => e.target.style.transform = 'scale(1)'}
      >
        Plot
      </button>
      {dataPoints.x.length > 0 && (
        <div>
          <h2 style={{
            fontSize: '2rem',
            marginTop: '20px',
            color: '#1abc9c',
          }}>Graph</h2>
          <Line data={chartData} options={chartOptions} />
        </div>
      )}
    </div>
  );
}


 
