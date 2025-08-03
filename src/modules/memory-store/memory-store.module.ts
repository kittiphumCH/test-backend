import { Module } from '@nestjs/common';
import { MemoryStoreController } from './memory-store.controller';
import { MemoryStoreService } from './memory-store.service';

@Module({
  controllers: [MemoryStoreController],
  providers: [MemoryStoreService],
  exports: [MemoryStoreService],
})
export class MemoryStoreModule {}
