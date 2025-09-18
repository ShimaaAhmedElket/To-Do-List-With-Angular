import { Component, Input } from '@angular/core';
import { TaskComponent } from "./task/task.component";
import { NewTaskComponent } from "./task/new-task/new-task.component";
type TaskData={title:string; summary:string; date: string; }
@Component({
  selector: 'app-tasks',
  standalone: true,
  imports: [TaskComponent, NewTaskComponent],
  templateUrl: './tasks.component.html',
  styleUrl: './tasks.component.css'
})
export class TasksComponent {
@Input({required:true}) id!: string;
@Input({required:true}) name!: string;
isAddingTask=false;
tasks = [
  {
    id: 't1',
    userId: 'u1',
    title: 'Master Angular',
    summary:
      'Learn all the basic and advanced features of Angular & how to apply them.',
    dueDate: '2025-10-31',
  },
  {
    id: 't2',
    userId: 'u3',
    title: 'Build first prototype',
    summary: 'Build a first prototype of the online shop website',
    dueDate: '2025-10-31',
  },
  {
    id: 't3',
    userId: 'u3',
    title: 'Prepare issue template',
    summary:
      'Prepare and describe an issue template which will help with project management',
    dueDate: '2025-09-28',
  },
];
get selectedUserTasks(){
  return this.tasks.filter((task)=>task.userId=== this.id);
}
onComplete(id:string){
this.tasks= this.tasks.filter((task)=>task.id !== id);
}
onAdd(){
this.isAddingTask=true;
}

onCancel(){
  this.isAddingTask= false;
}
onCreate(taskData:TaskData){
this.tasks.push({
  id: new Date().getTime().toString(),
  title: taskData.title,
  summary: taskData.summary,
  dueDate: taskData.date,
  userId: this.id
})
  this.isAddingTask= false;

}
}
