import { Component, OnInit, Input, Output, EventEmitter } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Store } from '@ngrx/store';
import { Task } from '../../models/task';
import { addTask, updateTask } from '../../store/tasks/tasks.actions';
import { v4 as uuid } from 'uuid';

@Component({
  selector: 'app-task-form',
  templateUrl: './task-form.component.html',
  styleUrls: ['./task-form.component.scss']
})
export class TaskFormComponent implements OnInit {
  @Input() taskToEdit?: Task;
  @Output() formSubmitted = new EventEmitter<void>();

  taskForm!: FormGroup;

  constructor(private fb: FormBuilder, private store: Store) {}

  ngOnInit(): void {
    this.initForm();
  }

  ngOnChanges(): void {
    // Reinitialize form if taskToEdit changes
    if (this.taskToEdit) {
      this.initForm();
    }
  }

  private initForm() {
    this.taskForm = this.fb.group({
      title: [this.taskToEdit?.title || '', Validators.required],
      description: [this.taskToEdit?.description || ''],
      priority: [this.taskToEdit?.priority || 1, [Validators.required, Validators.min(1), Validators.max(5)]],
      dueDate: [this.taskToEdit?.dueDate ? this.formatDate(this.taskToEdit.dueDate) : '', Validators.required]
    });
  }

  private formatDate(date: Date | string): string {
    const d = new Date(date);
    return d.toISOString().substring(0, 10);
  }

  onSubmit(): void {
    if (this.taskForm.invalid) return;

    const task: Task = {
      id: this.taskToEdit?.id || uuid(),
      title: this.taskForm.value.title,
      description: this.taskForm.value.description,
      priority: this.taskForm.value.priority,
      dueDate: new Date(this.taskForm.value.dueDate),
      completed: this.taskToEdit?.completed || false
    };

    if (this.taskToEdit) {
      this.store.dispatch(updateTask({ task }));
    } else {
      this.store.dispatch(addTask({ task }));
    }

    this.taskForm.reset({ priority: 1 });
    this.formSubmitted.emit(); // notify parent to clear taskToEdit
  }
}
