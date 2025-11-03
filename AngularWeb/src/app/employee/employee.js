"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Employee = void 0;
var Employee = /** @class */ (function () {
    // The above class properties are then initialized
    // using the constructor parameters. To do something
    // like this, TypeScript has a shorthand syntax which
    // reduces the amount of code we have to write
    //constructor(code: string, name: string, gender: string,
    //    annualSalary: number, dateOfBirth: string) {
    //    this.code = code;
    //    this.name = name;
    //    this.gender = gender;
    //    this.annualSalary = annualSalary;
    //    this.dateOfBirth = dateOfBirth;
    //}
    function Employee(code, name, gender, annualSalary, dateOfBirth) {
        this.code = code;
        this.name = name;
        this.gender = gender;
        this.annualSalary = annualSalary;
        this.dateOfBirth = dateOfBirth;
    }
    return Employee;
}());
exports.Employee = Employee;
//# sourceMappingURL=employee.js.map