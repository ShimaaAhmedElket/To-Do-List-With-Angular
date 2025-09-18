import { DatePipe } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';
type Task ={
  id: string;
  userId: string;
  title: string;
  dueDate: string;
  summary: string;
}
@Component({
  selector: 'app-task',
  standalone: true,
  imports: [DatePipe],
  templateUrl: './task.component.html',
  styleUrl: './task.component.css'
})
export class TaskComponent {
@Input({required: true}) task!:Task;
@Output() delete= new EventEmitter<string>();
onComplete(){
this.delete.emit(this.task.id);
}

}
