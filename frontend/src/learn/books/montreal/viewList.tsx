import '../inside/pages.css';
import './montreal.css';
import type { ComponentType } from 'react';
import type { Given } from '../inside/types';
import { Album, Basket, Body, Clock, Dinner, Dress, FamilyTree, Form, Hearing, Kitchen, Plan, Room, Till } from './games';
import type { GameName } from './types';
import { Bookplate, Colophon, Contents, Guide, Letters, Phrases, Scene, Tiles, TitlePage, Where, Words, Year } from './views';

const GAMES: Record<GameName, ComponentType<Given>> = { ear: Hearing, form: Form, dress: Dress, till: Till, map: Plan, clock: Clock, tree: FamilyTree, room: Room, basket: Basket, kitchen: Kitchen, body: Body, album: Album, dinner: Dinner };
export const VIEWS: Record<string, ComponentType<Given>> = { ...GAMES, scene: Scene, words: Words, phrases: Phrases, tiles: Tiles, letters: Letters, where: Where, bookplate: Bookplate, title: TitlePage, contents: Contents, guide: Guide, annee: Year, colophon: Colophon };
