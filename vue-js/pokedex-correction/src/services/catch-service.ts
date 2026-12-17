
export class CatchService {

  private readonly key: string = 'CAUGHT';

  constructor() {
    this.initCatchArray();
  }

  private initCatchArray(): void {
    let data: string|null = this.getCaught();
    if (!data) {
      data = '[]';
      localStorage.setItem(this.key, data);
    }
  }

  private getCaught(): string|null {
    return localStorage.getItem(this.key);
  }

  public getCaughtArray(): number[] {
    let data: string|null = this.getCaught();
    if (!data) {
      return [];
    }
    return JSON.parse(data);
  }

  public catchPokemon(id: number): void {
    let ids: number[] = this.getCaughtArray();
    if (!ids.includes(id)) {
      ids.push(id);
    } else {
      ids = ids.filter((item) => item !== id);
    }
    localStorage.setItem(this.key, JSON.stringify(ids));
  }

  public isCaught(id: number): boolean {
    return this.getCaughtArray().includes(id);
  }

}
