import { Component, inject } from '@angular/core';
import { CalculadoraService, Operacion } from './calculadora.service';

@Component({
  selector: 'app-calculadora',
  standalone: true,
  templateUrl: './calculadora.component.html',
  styleUrl: './calculadora.component.css',
})
export class CalculadoraComponent {
  protected readonly calculadora = inject(CalculadoraService);

  protected elegirOperacion(operacion: Operacion): void {
    this.calculadora.chooseOperation(operacion);
  }
}
