// All programmatic page sets.
import { colorPages } from './colors.mjs';
import { pairPages } from './pairs.mjs';
import { kidPages } from './kids.mjs';
import { drivingPages } from './driving.mjs';
import { jobPages } from './jobs.mjs';
import { gamePages } from './games.mjs';
export const SETS = { jobs: jobPages, games: gamePages, colors: colorPages, pairs: pairPages, driving: drivingPages, kids: kidPages };
export const setPages = [...jobPages, ...gamePages, ...colorPages, ...pairPages, ...drivingPages, ...kidPages];
