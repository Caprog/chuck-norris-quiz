import { getNotRepeatName } from "../../api/utils.js";
import { SFX } from "./sfx.constants.js";
import { QUESTIONS, NAMES, SUFFIXES } from "./data.js";

export const CHUCK_NORRIS_DATA = {
    SFX,
    questions: QUESTIONS,
    getNotRepeatName: (players) => {
        return getNotRepeatName(NAMES, SUFFIXES, players);
    }
}