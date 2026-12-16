export class Collection<T> {
  private items: T[];

  constructor(items: T[] = []) {
    this.items = [...items];
  }

  getAll(): T[] {
    return [...this.items];
  }

  get(index: number): T | undefined {
    return this.items[index];
  }

  clear(): void {
    this.items = [];
  }

  remove(index: number): void {
    if (index >= 0 && index < this.items.length) {
      this.items.splice(index, 1);
    }
  }

  replace(index: number, item: T): void {
    if (index >= 0 && index < this.items.length) {
      this.items[index] = item;
    }
  }
}