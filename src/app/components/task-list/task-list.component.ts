import { Component, OnInit, Output, EventEmitter } from '@angular/core';
import { Store } from '@ngrx/store';
import { Task } from '../../models/task';
import { Observable } from 'rxjs';
import { selectAllTasks } from '../../store/tasks/tasks.selectors';
import { deleteTask, toggleTaskCompletion } from '../../store/tasks/tasks.actions';

@Component({
  selector: 'app-task-list',
  templateUrl: './task-list.component.html',
  styleUrls: ['./task-list.component.scss']
})
export class TaskListComponent implements OnInit {
  tasks$!: Observable<Task[]>;

  @Output() editTask = new EventEmitter<Task>();

  constructor(private store: Store) {}

  ngOnInit(): void {
    this.tasks$ = this.store.select(selectAllTasks);
  }

  toggleCompletion(taskId: string) {
    this.store.dispatch(toggleTaskCompletion({ id: taskId }));
  }

  delete(taskId: string) {
    this.store.dispatch(deleteTask({ id: taskId }));
  }

  edit(task: Task) {
    this.editTask.emit(task);
  }
}
