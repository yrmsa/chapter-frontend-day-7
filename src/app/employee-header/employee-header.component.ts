import { Component, inject, OnInit } from '@angular/core';
import { ActivatedRoute, RouterOutlet, RouterLink, Router } from '@angular/router';
import { EmployeeDetailComponent } from '../employee-detail/employee-detail.component';
import { EmployeeCardComponent } from '../employee-card/employee-card.component';

const empData = [
    {
      id: 1,
      name: "Liko",
      title: "Senior Dev",
      salary: {
        amount: 1000,
        currency: "USD",
      },
      car: {
        brand: "suzuki",
        name: "fronx"
      }
    },
    {
      id: 2,
      name: "Venicia",
      title: "Senior Dev",
      salary: {
        amount: 90000000,
        currency: "IDR",
      },
      car: {
        brand: "mazda",
        name: "mazda 3"
      }
    },
  ];

@Component({
  selector: 'app-employee-header',
  standalone: true,
  imports: [
    RouterOutlet,
    RouterLink,
    EmployeeDetailComponent,
    EmployeeCardComponent,
  ],
  templateUrl: './employee-header.component.html',
  styleUrl: './employee-header.component.css'
})
export class EmployeeHeaderComponent implements OnInit {
  id: string | null = null;
  data: typeof empData[0] | null = null;
  listIdAndName: {id: number, name: string}[] = [];

  router = inject(Router);
  route = inject(ActivatedRoute)

  ngOnInit(): void {
    this.listIdAndName = empData.map(emp => {return {id: emp.id, name: emp.name}});

    this.route.paramMap.subscribe(data => {
      if (data.get('id')) {
        this.id = data.get('id');
        this.data = empData.find((emp) => emp.id === Number(this.id)) ?? null;
      }
    });
  }

  handleItemSelection(ev: number) {
    this.router.navigate(['employee', ev]);
  }

  handleSalaryIncrease(ev: number) {
    if (!this.data) return;
    this.data.salary.amount = ev;
  } 
}
