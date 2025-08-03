import { Controller, Get } from '@nestjs/common';
import { MemoryStoreService } from './memory-store.service';

@Controller('memory-store')
export class MemoryStoreController {
    constructor(private readonly memoryStoreService: MemoryStoreService) {}

}
