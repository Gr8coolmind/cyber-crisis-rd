import data from './ransomware.json';
import { validateScenario } from '../engine/scenarioValidator';
export const scenario = validateScenario(data);
