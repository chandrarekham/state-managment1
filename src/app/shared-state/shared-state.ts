import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { Observable } from 'rxjs';
import { Counter } from './counter';

@Component({
  selector: 'app-shared-state',
  imports: [CommonModule],
  templateUrl: './shared-state.html',
  styleUrl: './shared-state.css'
})
export class SharedState  implements OnInit{
  initialValue:number=5;
  counter$:Observable<number> | undefined
  constructor(private counterService:Counter){}



  ngOnInit(): void {
    this.counter$=this.counterService.counter$;
  }
increment(){this.counterService.increment();}
decrement(){this.counterService.decrement();}
reset(){this.counterService.reset()}
}
