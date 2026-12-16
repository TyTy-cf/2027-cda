export class Caught {


    private readonly key: string = 'Caught';

    constructor() {
       this.initCaught();
    }

    initCaught(): void {
        const caught = localStorage.getItem(this.key);
        if (!caught) {
            localStorage.setItem(this.key, JSON.stringify([]));
        }
    }

    getCaught(): string|null {
        return localStorage.getItem(this.key);
    }

    catchPokemon(pokemonId: number): void {
        const caught = JSON.parse(localStorage.getItem(this.key) || '[]');
        if (!caught.includes(pokemonId)) {
            caught.push(pokemonId);
            localStorage.setItem(this.key, JSON.stringify(caught));
        }
    }

    isCaught(pokemonId: number): boolean {
        const caught = JSON.parse(localStorage.getItem(this.key) || '[]');
        return caught.includes(pokemonId);
    }

   
}