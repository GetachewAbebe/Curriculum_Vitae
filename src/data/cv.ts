/**
 * The CV content lives in cv.json. Edit it by hand, or in the browser: run
 * `npm run dev`, press "Edit CV", and Save writes your changes back to cv.json.
 * It is checked against src/data/schema.ts by the unit tests, when saving from
 * the editor, and at build time (validation stays out of the browser bundle).
 */
import data from "./cv.json";
import type { CV } from "./schema";

export const cv = data as CV;
