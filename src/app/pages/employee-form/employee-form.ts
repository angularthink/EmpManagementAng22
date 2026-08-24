import { Component, inject } from '@angular/core';
import { EmployeeModel } from '../../core/model/classes/employee.model';
import { FormsModule, NgModel } from '@angular/forms';
import { EmployeeService } from '../../core/services/employee-service';

@Component({
  selector: 'app-employee-form',
  imports: [FormsModule],
  templateUrl: './employee-form.html',
  styleUrl: './employee-form.css',
})
export class EmployeeForm {

  employeeObj: EmployeeModel = new EmployeeModel();

  empService = inject(EmployeeService);

  onSubmit() {
    this.empService.OnCreateEmployee(this.employeeObj).subscribe({
      next: (res: EmployeeModel) => {
        alert("Employee Created Successfully");
      },
   
      error: (err: any) => {
        alert("Error while creating employee");
      }
    })
  }

}
