import type { Item, Evento } from './types';
import seedRaw from '../data/itens-seed.json';

export const seedItens: Item[] = seedRaw.itens as Item[];
export const seedEvento: Evento = seedRaw.evento as Evento;
