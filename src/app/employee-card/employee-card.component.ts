import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-employee-card',
  standalone: true,
  imports: [],
  templateUrl: './employee-card.component.html',
  styleUrl: './employee-card.component.css'
})
export class EmployeeCardComponent {
  @Input() emp: {id: number, name: string} | null = null;
  @Output() callback: EventEmitter<number> = new EventEmitter<number>();

  selectItem(id: number) {
    this.callback.emit(id);
  }
}
