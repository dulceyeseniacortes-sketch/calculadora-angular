import { Injectable, signal } from '@angular/core';

export type Operacion = '+' | '−' | '×' | '÷';

@Injectable({ providedIn: 'root' })
export class CalculadoraService {
  readonly display = signal('0');
  readonly errorMessage = signal('');

  private previousValue: number | null = null;
  private pendingOperation: Operacion | null = null;
  private waitingForOperand = false;

  inputDigit(digit: string): void {
    this.prepareForInput();
    this.display.update((value) =>
      this.waitingForOperand || value === '0' ? digit : value + digit,
    );
    this.waitingForOperand = false;
  }

  inputDecimal(): void {
    this.prepareForInput();
    if (this.waitingForOperand) {
      this.display.set('0.');
      this.waitingForOperand = false;
      return;
    }

    if (!this.display().includes('.')) {
      this.display.update((value) => value + '.');
    }
  }

  chooseOperation(operation: Operacion): void {
    if (this.errorMessage()) {
      return;
    }

    const currentValue = Number(this.display());
    if (this.previousValue !== null && this.pendingOperation && !this.waitingForOperand) {
      const result = this.evaluate(
        this.previousValue,
        currentValue,
        this.pendingOperation,
      );
      if (result === null) {
        return;
      }

      this.display.set(this.format(result));
      this.previousValue = result;
    } else {
      this.previousValue = currentValue;
    }

    this.pendingOperation = operation;
    this.waitingForOperand = true;
  }

  calculate(): void {
    if (
      this.errorMessage() ||
      this.previousValue === null ||
      this.pendingOperation === null ||
      this.waitingForOperand
    ) {
      return;
    }

    const result = this.evaluate(
      this.previousValue,
      Number(this.display()),
      this.pendingOperation,
    );
    if (result === null) {
      return;
    }

    this.display.set(this.format(result));
    this.previousValue = null;
    this.pendingOperation = null;
    this.waitingForOperand = true;
  }

  deleteLast(): void {
    if (this.errorMessage()) {
      this.clear();
      return;
    }

    if (this.waitingForOperand) {
      return;
    }

    this.display.update((value) =>
      value.length <= 1 ? '0' : value.slice(0, -1),
    );
    if (this.display() === '' || this.display() === '-') {
      this.display.set('0');
    }
  }

  clear(): void {
    this.display.set('0');
    this.errorMessage.set('');
    this.previousValue = null;
    this.pendingOperation = null;
    this.waitingForOperand = false;
  }

  private prepareForInput(): void {
    if (this.errorMessage()) {
      this.clear();
    }
  }

  private evaluate(
    left: number,
    right: number,
    operation: Operacion,
  ): number | null {
    if (operation === '÷' && right === 0) {
      this.showError('No se puede dividir entre cero.');
      return null;
    }

    let result: number;
    switch (operation) {
      case '+':
        result = left + right;
        break;
      case '−':
        result = left - right;
        break;
      case '×':
        result = left * right;
        break;
      case '÷':
        result = left / right;
        break;
    }

    if (!Number.isFinite(result)) {
      this.showError('El resultado no es un número válido.');
      return null;
    }

    return result;
  }

  private showError(message: string): void {
    this.display.set('0');
    this.errorMessage.set(message);
    this.previousValue = null;
    this.pendingOperation = null;
    this.waitingForOperand = true;
  }

  private format(value: number): string {
    return (Object.is(value, -0) ? 0 : Number(value.toPrecision(12))).toString();
  }
}
