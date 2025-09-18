import { Component } from '@angular/core';

@Component({
  selector: 'app-local-state',
  imports: [],
  templateUrl: './local-state.html',
  styleUrl: './local-state.css'
})
export class LocalState {
  counter:number=0
  increment(){
    this.counter++
  }
  decrement(){
    this.counter--
  }

}
