import { CalculadoraService } from './calculadora.service';

describe('CalculadoraService', () => {
  let calculadora: CalculadoraService;

  beforeEach(() => {
    calculadora = new CalculadoraService();
  });

  it('calculates the four basic operations', () => {
    calculadora.inputDigit('8');
    calculadora.chooseOperation('+');
    calculadora.inputDigit('4');
    calculadora.calculate();
    expect(calculadora.display()).toBe('12');

    calculadora.clear();
    calculadora.inputDigit('8');
    calculadora.chooseOperation('−');
    calculadora.inputDigit('4');
    calculadora.calculate();
    expect(calculadora.display()).toBe('4');

    calculadora.clear();
    calculadora.inputDigit('8');
    calculadora.chooseOperation('×');
    calculadora.inputDigit('4');
    calculadora.calculate();
    expect(calculadora.display()).toBe('32');

    calculadora.clear();
    calculadora.inputDigit('8');
    calculadora.chooseOperation('÷');
    calculadora.inputDigit('4');
    calculadora.calculate();
    expect(calculadora.display()).toBe('2');
  });

  it('shows a recoverable error when dividing by zero', () => {
    calculadora.inputDigit('8');
    calculadora.chooseOperation('÷');
    calculadora.inputDigit('0');
    calculadora.calculate();

    expect(calculadora.errorMessage()).toBe('No se puede dividir entre cero.');

    calculadora.inputDigit('5');
    expect(calculadora.errorMessage()).toBe('');
    expect(calculadora.display()).toBe('5');
  });

  it('clears the current entry without leaving stale errors', () => {
    calculadora.inputDigit('9');
    calculadora.deleteLast();
    expect(calculadora.display()).toBe('0');

    calculadora.inputDigit('1');
    calculadora.chooseOperation('÷');
    calculadora.inputDigit('0');
    calculadora.calculate();
    calculadora.clear();
    expect(calculadora.display()).toBe('0');
    expect(calculadora.errorMessage()).toBe('');
  });
});
