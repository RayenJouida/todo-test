import { createReducer, on } from '@ngrx/store';
import { Task } from '../../models/task';
import { addTask, updateTask, deleteTask, toggleTaskCompletion, clearTasks } from './tasks.actions';

export interface TasksState {
  tasks: Task[];
}

export const initialState: TasksState = {
  tasks: []
};

export const tasksReducer = createReducer(
  initialState,
  on(addTask, (state, { task }) => ({ ...state, tasks: [...state.tasks, task] })),
  on(updateTask, (state, { task }) => ({
    ...state,
    tasks: state.tasks.map(t => t.id === task.id ? task : t)
  })),
  on(deleteTask, (state, { id }) => ({
    ...state,
    tasks: state.tasks.filter(t => t.id !== id)
  })),
  on(toggleTaskCompletion, (state, { id }) => ({
    ...state,
    tasks: state.tasks.map(t => t.id === id ? { ...t, completed: !t.completed } : t)
  })),
  on(clearTasks, state => ({ ...state, tasks: [] }))
);
