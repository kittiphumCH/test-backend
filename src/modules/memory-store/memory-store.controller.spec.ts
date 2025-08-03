import { Test, TestingModule } from '@nestjs/testing';
import { MemoryStoreController } from './memory-store.controller';

describe('MemoryStoreController', () => {
  let controller: MemoryStoreController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [MemoryStoreController],
    }).compile();

    controller = module.get<MemoryStoreController>(MemoryStoreController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
