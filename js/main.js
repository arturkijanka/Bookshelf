import "./events.js";

import { calcStats, statsBk } from './statistics.js';
import { renderBooks, renderStats } from "./ui.js";
import { loadLibrary } from "./storage.js";

loadLibrary();
renderBooks();
calcStats();
renderStats();

// Funkcjonalność sortowania książek