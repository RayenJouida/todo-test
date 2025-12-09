import { Component } from '@angular/core';
import { Task } from '../../models/task';
import { Store } from '@ngrx/store';
import { Router } from '@angular/router';
import { logout } from '../../store/auth/auth.actions';
import { clearTasks } from '../../store/tasks/tasks.actions';

@Component({
  selector: 'app-tasks',
  templateUrl: './tasks.component.html',
  styleUrls: ['./tasks.component.scss']
})
export class TasksComponent {
  taskToEdit?: Task;

  constructor(private store: Store, private router: Router) {}

  editTask(task: Task) {
    this.taskToEdit = task;
  }

  clearEdit() {
    this.taskToEdit = undefined;
  }

  logout() {
    this.store.dispatch(logout());
    this.store.dispatch(clearTasks());
    this.router.navigate(['/login']);
  }
}
