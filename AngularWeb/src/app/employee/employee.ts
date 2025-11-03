export interface IEmployee {
    code: string;
    name: string;
    gender: string;
    annualSalary: number;
    dateOfBirth: string;
}

export class Employee implements IEmployee {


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

    constructor(public code: string, public name: string, public gender: string,
        public annualSalary: number, public dateOfBirth: string) {
    }

}