import { Module } from '@nestjs/common';
import { TodosController } from './todos.controller';
import { TodosService } from './todos.service';
import { MemoryStoreModule } from '../memory-store/memory-store.module';

@Module({
  controllers: [TodosController],
  providers: [TodosService],
  imports: [MemoryStoreModule]
})
export class TodosModule {}
