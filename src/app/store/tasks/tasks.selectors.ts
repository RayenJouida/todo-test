import { createFeatureSelector, createSelector } from '@ngrx/store';
import { TasksState } from './tasks.reducer';

export const selectTasksState = createFeatureSelector<TasksState>('tasks');

export const selectAllTasks = createSelector(
  selectTasksState,
  (state: TasksState) => state.tasks
);

export const selectCompletedTasks = createSelector(
  selectTasksState,
  (state: TasksState) => state.tasks.filter(t => t.completed)
);

export const selectPendingTasks = createSelector(
  selectTasksState,
  (state: TasksState) => state.tasks.filter(t => !t.completed)
);
