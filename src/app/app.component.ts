import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterOutlet, RouterLink, RouterLinkActive, Router } from '@angular/router';
import { EmpIdPipe } from './emp-id.pipe';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    RouterOutlet,
    FormsModule,
    CommonModule,
    RouterLink,
    RouterLinkActive
],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  router = inject(Router);

  title = 'employee-project 123';
  name = "jane";
  isActive = true;
  counter = 0;
  inputValue = "";

  isYellow = true;

  isLoading = false;

  todayDt = new Date();

  employee = [
    {
      id: '1',
      name: "jena",
      car: {
        brand: "suzuki",
        carName: "fronx"
      }
    },
    {
      id: '2',
      name: "jeni",
      car: {
        brand: "mitsubishi",
        carName: "xpander"
      }
    },
    {
      id: '3',
      name: "jenu",
      car: {
        brand: "honda",
        carName: "city"
      }
    },
    {
      id: '4',
      name: "jeno",
      car: {
        brand: "toyota",
        carName: "avanza"
      }
    },
    {
      id: '5',
      name: "joni",
      car: {
        brand: "mazda",
        carName: "cx-3"
      }
    },
  ];

  // ngmodel variable
  username = "chris";

  cappybaraSrc = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRrLlG9IY-SFEDa0gSgI6rfpx9YnPuzes3bgEZMkeQebA73kyWiUJ765yZT&s=10";
  cappybaraAlt = "cappybara with orange image";
  imgWidth: number | null = 500;

  redirectEmpHandler(ev: SubmitEvent) {
    ev.preventDefault();
    const formElement = ev.target as HTMLFormElement;
    const formData = new FormData(formElement);
    const data = Object.fromEntries((formData as any).entries());
    this.router.navigate(["employee", data['empId']]);
  }

  loadingHandler() {
    this.isLoading = true;
    setTimeout(() => {
      this.isLoading = false;
    }, 3000)
  }

  showLog(ev: MouseEvent) {
    console.log("halo david disini.");
    console.log(ev);
  }

  addCounter() {
    this.counter += 1;
  }

  inputChange(ev: Event) {
    const value = (ev.target as HTMLInputElement).value;
    this.inputValue = value.replaceAll("o", "");
  }

  submitForm(ev: Event) {
    ev.preventDefault();
    console.log("submit form", ev);
  }
}
