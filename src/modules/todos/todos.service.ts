import { BadRequestException, HttpException, Injectable, InternalServerErrorException, Logger, NotFoundException } from '@nestjs/common';
import { CreateTodoDto, TodoDto, UpdateTodoDto } from './dto/create.dto';
import { MemoryStoreService } from '../memory-store/memory-store.service';
import { v4 as uuidv4 } from 'uuid';

@Injectable()
export class TodosService {
    constructor(private readonly memoryStoreService: MemoryStoreService) { }

    createTodo(todo: CreateTodoDto) {
        const currentTodos = this.memoryStoreService.get('todos') || [];
        const newTodo = {
            id: uuidv4(),
            todoName: todo.todoName,
            todoDescription: todo.todoDescription || null,
            dueDate: todo.dueDate || null,
            todoStatus: todo.todoStatus,
            createdAt: new Date(),
            updatedAt: new Date(),
        }
        this.memoryStoreService.set('todos', [...currentTodos, newTodo]);

        return this.memoryStoreService.get('todos');
    }

    getTodos() {
        return this.memoryStoreService.get('todos');
    }

    getTodoById(id: string) {
        const currentTodos = this.memoryStoreService.get('todos') || [];
        const todo = currentTodos.find((todo: TodoDto) => todo.id === id);
        if (!todo) {
            throw new NotFoundException(`Todo with id ${id} not found`);
        }
        return todo;
    }

    updateTodo(id: string, todo: UpdateTodoDto) {
        const currentTodos = this.memoryStoreService.get('todos') || [];
      
        const index = currentTodos.findIndex((t: TodoDto) => t.id === id);
        if (index === -1) {
          throw new NotFoundException(`Todo with id ${id} not found`);
        }
      
        const filteredUpdates = Object.fromEntries(
          Object.entries(todo).filter(([_, value]) => value !== undefined)
        );
      
        const updatedTodo = {
          ...currentTodos[index],
          ...filteredUpdates,
          updatedAt: new Date(),
        };
      
        currentTodos[index] = updatedTodo;
        this.memoryStoreService.set('todos', currentTodos);
      
        return updatedTodo;
    }

    deleteTodo(id: string) {
        const currentTodos = this.memoryStoreService.get('todos') || [];
        const updatedTodos = currentTodos.filter((todo: TodoDto) => todo.id !== id);
        this.memoryStoreService.set('todos', updatedTodos);
        return this.memoryStoreService.get('todos');
    }
}
