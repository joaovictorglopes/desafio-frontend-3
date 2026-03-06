import { useState } from 'react';
import screen from './img/screen.png';
import Calculadora from './functions/Calculadora';
import './App.css';

const CalculaValor = () => {
  const valor = parseFloat(display);
  switch (operacao) {
    case '+':
      resultado = prev + valor;
    case '-':
      resultado = prev - valor;
    case '*':
      resultado = prev * valor;
    case '/':
      resultado = prev / valor;
  }
};
const Clear = () => {
  setDisplay(0);
  setPrev(0);
  setOperacao(null);
};

const App = () => {
  return (
    <div className="app">
      <Calculadora />
    </div>
  );
};

export default App;
