export const PHASES = {
    LOBBY: 'lobby',
    GAME_START: 'game_start',
    PREPARE_TO_QUESTION: 'prepare_to_question',
    QUESTION: 'question',
    FEEDBACK: 'feedback',
    SCORE: 'score',
    GAME_OVER: 'game_over'
}

export const FLOW = [
    PHASES.LOBBY,
    PHASES.GAME_START,
    PHASES.PREPARE_TO_QUESTION,
    PHASES.QUESTION,
    PHASES.FEEDBACK,
    PHASES.SCORE,
    PHASES.GAME_OVER
]