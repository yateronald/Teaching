import '../inside/pages.css';
import './chat.css';
import type { ComponentType } from 'react';
import type { Given } from '../inside/types';
import { Count, Hear, Pairs, Paint, Reply, Shadow, Spell, Spot, Stick, Train } from './games';
import { Secret } from './secrets';
import type { GameName } from './types';
import { Bookplate, Colophon, Contents, Diploma, GrownUps, Nothing, Talk, TitlePage, Words } from './views';

const GAMES: Record<GameName, ComponentType<Given>> = { hear: Hear, pairs: Pairs, spell: Spell, count: Count, train: Train, paint: Paint, spot: Spot, stick: Stick, shadow: Shadow, reply: Reply };
export const VIEWS: Record<string, ComponentType<Given>> = { ...GAMES, words: Words, talk: Talk, secret: Secret, prize: Nothing, bookplate: Bookplate, title: TitlePage, contents: Contents, grownups: GrownUps, diplome: Diploma, colophon: Colophon };
