import { AuthState } from './auth/auth.reducer';
import { TasksState } from './tasks/tasks.reducer';

export interface AppState {
  auth: AuthState;
  tasks: TasksState;
}
