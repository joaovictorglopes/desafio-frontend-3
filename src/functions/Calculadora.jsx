import { useState } from 'react';
import Display from './Display';
import Button from './Button';
import styles from './Calculadora.module.css';

const botoes = [
  { label: 'AC', variant: 'btn' },
  { label: 'X', variant: 'btn' },
  { label: '%', variant: 'btn' },
  { label: '/', variant: 'operador' },
  { label: '7', variant: '' },
  { label: '8', variant: '' },
  { label: '9', variant: '' },
  { label: '*', variant: 'operador' },
  { label: '4', variant: '' },
  { label: '5', variant: '' },
  { label: '6', variant: '' },
  { label: '-', variant: 'operador' },
  { label: '1', variant: '' },
  { label: '2', variant: '' },
  { label: '3', variant: '' },
  { label: '+', variant: 'operador' },
  { label: '0', variant: '', wide: true },
  { label: '.', variant: '' },
  { label: '=', variant: 'operador' },
];

export default function Calculadora() {
  const [display, setDisplay] = useState('0');
  const [prev, setPrev] = useState(null);
  const [operacao, setOperacao] = useState(null);
  const [wait, setWait] = useState(false);
  console.log(display);

  function handleNumero(num) {
    if (wait) {
      setDisplay(num);
      setWait(false);
    } else {
      setDisplay(display === '0' ? num : display + num);
      console.log(num);
    }
  }
  function handleOperacao(op) {
    setPrev(parseFloat(display));
    setOperacao(op);
    setWait(true);
  }
  function handleIgual() {
    if (operacao === null || wait) return;
    const x = prev;
    const y = parseFloat(display);

    const resultadoFinal = {
      '+': x + y,
      '-': x - y,
      '*': x * y,
      '/': y !== 0 ? x / y : 'Operação Impossível',
    };
    setDisplay(String(resultadoFinal[operacao]));
    setOperacao(null);
    setPrev(null);
    setWait(false);
  }
  function handleAC() {
    setDisplay('0');
    setOperacao(null);
    setPrev(null);
    setWait(false);
  }
  function handleVoltar() {
    setDisplay('0');
  }

  function handlePorcentagem() {
    setDisplay(String(parseFloat(display) / 100));
  }
  function handlePonto() {
    if (wait) {
      setDisplay('0.');
      setWait(false);
      return;
    }
    if (!display.includes('.')) {
      setDisplay(display + '.');
    }
  }
  function handleClick(label) {
    if (label === 'AC') handleAC();
    else if (label === '.') handlePonto();
    else if (label === '%') handlePorcentagem();
    else if (label === '=') handleIgual();
    else if (label === 'X') handleVoltar();
    else if (['+', '*', '-', '/'].includes(label)) handleOperacao(label);
    else handleNumero(label);
  }
  return (
    <div className={styles.calculadora}>
      <Display value={display} />
      <div className={styles.grid}>
        {botoes.map((b) => (
          <Button
            key={b.label}
            label={b.label}
            variant={b.variant}
            wide={b.wide}
            onClick={handleClick}
          />
        ))}
      </div>
    </div>
  );
}
