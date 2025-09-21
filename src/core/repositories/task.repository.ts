import { Task } from '../entities/task.entity';

export interface TaskRepository {
  create(task: Task): Promise<Task>;
  findById(taskId: string): Promise<Task | null>;
  update(task: Partial<Task>): Promise<Task>;
}
