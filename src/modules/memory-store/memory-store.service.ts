import { Injectable } from '@nestjs/common';

@Injectable()
export class MemoryStoreService {
    private readonly store: Map<string, any> = new Map();

    set(key: string, value: any) {
        this.store.set(key, value);
    }

    get(key: string) {
        return this.store.get(key) || [];
    }

    delete(key: string) {
        this.store.delete(key);
    }

    getAll() {
        return Array.from(this.store.values());
    }

    clear() {
        this.store.clear();
    }

    size() {
        return this.store.size;
    }
}
