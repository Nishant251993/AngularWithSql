import { Component } from '@angular/core'

@Component({
    selector: 'my-employee',
    templateUrl: 'app/employee/employee.component.html',
    styleUrls: ['app/employee/employee.component.css']
})

export class EmployeeComponent {
    firstName: string = "Nishant";
    lastName: string = "Patel";
    gender: string = "Male";
    age: number = 32;

}