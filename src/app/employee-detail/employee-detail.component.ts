import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';

interface Salary {
  amount: number;
  currency: string;
}

@Component({
  selector: 'app-employee-detail',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './employee-detail.component.html',
  styleUrl: './employee-detail.component.css'
})
export class EmployeeDetailComponent {
  @Input() salaryData: Salary | null = null;
  @Output() salaryIncrease = new EventEmitter<number>();

  percentage = 0;

  handleSalaryIncrease() {
    if (!this.salaryData) return;
    const newSalary = this.salaryData.amount* (1 + this.percentage/100);
    console.log("up salary to:", newSalary);
    this.salaryIncrease.emit(newSalary);
  }

  handleKeyDown(ev: KeyboardEvent) {
    console.log(ev);
    if (ev.key === 'Enter') {
      this.handleSalaryIncrease();
    }
  }
}
