import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

import {
 MatCardModule
} from '@angular/material/card';

@Component({

 selector:'app-mes-conges',

 standalone:true,

 imports:[
  CommonModule,
  MatCardModule
 ],

 templateUrl:'./mes-conges.component.html',

styleUrls:[
 './mes-conges.component.css'
]

})

export class MesCongesComponent {

}