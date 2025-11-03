"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AppComponent = void 0;
var core_1 = require("@angular/core");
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
var AppComponent = /** @class */ (function () {
    function AppComponent() {
        this.pageHeader = 'Employee Details';
        this.imagePath = 'https://www.pragimtech.com/wp-content/uploads/2019/02/pargim-logo-1.png';
        this.isDisabled = true;
        this.name = "Nishant";
    }
    AppComponent.prototype.OnClick = function () {
        console.log("Button Clicked!");
    };
    ;
    AppComponent = __decorate([
        core_1.Component({
            selector: 'my-app',
            template: "   \n                <list-employee></list-employee>\n                <br/><br/>\n                Your Text : <input type='text' [(ngModel)]='name'/>\n                <br/><br/>\n                <simple [simpleInput]='name'></simple>\n            "
        })
    ], AppComponent);
    return AppComponent;
}());
exports.AppComponent = AppComponent;
//# sourceMappingURL=app.component.js.map