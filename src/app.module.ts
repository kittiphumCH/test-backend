import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { TodosModule } from './modules/todos/todos.module';
import { MemoryStoreModule } from './modules/memory-store/memory-store.module';

@Module({
  imports: [TodosModule, MemoryStoreModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
