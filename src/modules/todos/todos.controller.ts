import { Body, Controller, Delete, Get, HttpCode, Param, ParseIntPipe, Patch, Post } from '@nestjs/common';
import { TodosService } from './todos.service';
import { CreateTodoDto, UpdateTodoDto } from './dto/create.dto';

@Controller('todos')
export class TodosController {
    constructor(private readonly todosService: TodosService) {}

    @HttpCode(200)
    @Post('create')
    createTodo(@Body() dto: CreateTodoDto) {
        return this.todosService.createTodo(dto);
    }

    @HttpCode(200)
    @Get('get-all')
    getTodos() {
        return this.todosService.getTodos();
    }

    @HttpCode(200)
    @Get('get-by-id/:id')
    getTodoById(@Param('id') id: string) {
        return this.todosService.getTodoById(id);
    }

    @HttpCode(200)
    @Patch('update/:id')
    updateTodo(
      @Param('id') id: string,
      @Body() dto: UpdateTodoDto,
    ) {
      return this.todosService.updateTodo(id, dto);
    }

    @HttpCode(204)
    @Delete('delete/:id')
    deleteTodo(@Param('id') id: string) {
        return this.todosService.deleteTodo(id);
    }
}
