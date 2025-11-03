import { Component } from '@angular/core';
/*in image interpolation from Component to View*/
/* Property Binding  <img [src]='imagePath'/>*/

                //<div>
                //<img src={{imagePath}}/>

                //<h1>{{pageHeader}}</h1>

                //<my-employee></my-employee>
                //<button [disabled]='isDisabled'>Click Me</button>
                //<br/><br/>
                //<button (click)='OnClick()'>Click Me</button>
                //<br/><br/>
                //<button on-click='OnClick()'>Click Me</button>
                //<br/> <br/>
                //Name : <input [value]='name' (input)='name = $event.target.value'>

                //<br/><br/>
                //Name : <input [(ngModel)]='name'>
                //<br/>
                //You entered : {{name}}
                //</div>
                //         <br/><br/>
@Component({
    selector: 'my-app',
    template: `   
                <list-employee></list-employee>
                <br/><br/>
                Your Text : <input type='text' [(ngModel)]='name'/>
                <br/><br/>
                <simple [simpleInput]='name'></simple>
            `
})
export class AppComponent {
    pageHeader: string = 'Employee Details';
    imagePath: string = 'https://www.pragimtech.com/wp-content/uploads/2019/02/pargim-logo-1.png';
    isDisabled: boolean = true;
    OnClick(): void{
    console.log("Button Clicked!");
    };
    name: string = "Nishant";

}
