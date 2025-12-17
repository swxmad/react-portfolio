import logo from './logo.svg';
import './App.css';
import Header from './components/Header';
import Portfolio from './components/Portfolio';
import About from './components/Adout';

function App() {
  return (
    <div className="App">
        <Header/>
        <Portfolio/>
        <About/>
    </div>
  );
}

export default App;
