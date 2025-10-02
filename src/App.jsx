import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import './App.css';
import BasicCalculator from './pages/BasicCalculator'; 
import GraphPlotter from './pages/GraphPlotter'; 
import MatricesOperator from './pages/MatricesOperator';
import EuclideanandManhattandistances from './pages/EuclideanandManhattandistances'; 
import ComplexNumberOperators from './pages/ComplexNumberOperators';
import Home from './pages/Home';
import About from './pages/About';
import Helpline from './pages/Helpline';
function App() {
   return (
      <Router>
         <>
         <h2 style={{ textAlign: 'center', color: 'blue', fontSize: '2em' }}>
  Welcome to Mathezone!!
</h2>
<nav>
<nav>
  <ul className="horizontal-nav">
    <li><Link to="/">HOME</Link></li>
    <li><Link to="/about">ABOUT</Link></li>
    <li><Link to="/helpline">HELPLINE</Link></li>
  </ul>
  <Routes>
   <Route path="/" element={<Home />} />
   <Route path="/about" element={<About />} />
   <Route path="/helpline" element={<Helpline />} /> </Routes>

   
  <ul className="vertical-nav">
    <li><Link to="/basic-calculator">BASIC CALCULATOR</Link></li>
    <li><Link to="/graph-plotter">GRAPH PLOTTER</Link></li>
    <li><Link to="/matrices-operator">MATRICES OPERATOR</Link></li>
    <li><Link to="/euclidean-and-manhattan-distances">EUCLIDEAN & MANHATTAN DISTANCES</Link></li>
    <li><Link to="/complex-number-operators">COMPLEX NUMBER OPERATORS</Link></li>
  </ul>
</nav>

            </nav>
            <Routes>
            <Route path="/basic-calculator" element={<BasicCalculator />} />
   <Route path="/graph-plotter" element={<GraphPlotter />} />
   <Route path="/matrices-operator" element={<MatricesOperator />} />
   <Route path="/euclidean-and-manhattan-distances" element={<EuclideanandManhattandistances />} />
   <Route path="/complex-number-operators" element={<ComplexNumberOperators />} />
</Routes>

         </>
      </Router>
   );
}

export default App;




