// Vibecoding phrases, by the effect that acts them out. Lower case, ' for any
// apostrophe.
const GROUPS: Record<string, readonly string[]> = {
  lockin: [
    'lock in', 'lock ein', 'lock-in', 'lockin', 'locked in', 'lock it in', 'lock dich ein', 'eingelockt', 'time to lock in',
    'focus', 'fokus', 'stay focused', 'konzentrier dich', 'konzentriere dich',
  ],
  gold: [
    'make no mistakes', 'no mistakes', "don't make mistakes", "don't make any mistakes", 'without mistakes',
    'mach keine fehler', 'mache keine fehler', 'keine fehler', 'ohne fehler', 'fehlerfrei', 'keine bugs', 'ohne bugs',
    'no bugs', 'bug free', 'no errors', "don't break anything", 'mach nichts kaputt', 'mache nichts kaputt',
    'production ready', 'production-ready', 'perfekt', 'perfect', 'flawless', 'triple check', 'double check',
  ],
  claude: [
    'claude', 'claude code', 'opus', 'sonnet', 'haiku', 'fable', 'anthropic', 'vibecoding', 'vibe coding', 'vibe code',
    'vibecode', 'you are a senior engineer', 'you are a senior developer', 'du bist ein senior entwickler', '10x engineer',
  ],
  bau: [
    'mach das', 'mache das', 'mach es', 'mache es', "mach's", 'machs', 'mach mal', 'mach einfach', 'mach alles',
    'bau das', 'bau mir', 'baue mir', 'build it', 'build this', 'build me', 'do it', 'just do it', 'do everything',
    'make it work', 'one shot', 'oneshot', 'one-shot',
  ],
  rakete: [
    'los', "los geht's", 'los gehts', "let's go", 'lets go', 'lfg', 'ship it', 'push', 'send it', 'yolo', 'full send', 'hau raus',
    'gib gas', 'vollgas',
  ],
  koch: ["let's cook", 'lets cook', 'let him cook', 'let it cook', 'cook', 'cooking', 'lass ihn kochen', 'koch'],
  weiter: [
    'weiter', 'mach weiter', 'mache weiter', 'weiter so', 'weitermachen', 'nächster schritt', 'und jetzt',
    'continue', 'keep going', 'go on', 'carry on', 'next', 'next step', "don't stop", 'nicht aufhören',
  ],
  nochmal: ['nochmal', 'noch mal', 'noch einmal', 'try again', 'again', 'retry', 'one more time', 'versuch es nochmal'],
  bug: [
    'fix', 'fix it', 'fix this', 'fix das', 'fix es', 'fixe das', 'fix everything', 'fix all', 'reparier das', 'behebe das',
    'geht nicht', 'geht immer noch nicht', 'funktioniert nicht', 'klappt nicht', 'immer noch kaputt', 'kaputt',
    "doesn't work", 'not working', 'still broken', "it's broken", 'bug', 'bugs', 'error', 'errors', 'fehler', 'debug',
  ],
  traurig: [
    'scheiße', 'scheisse', 'scheiß', 'scheiss', 'beschissen', 'arsch', 'arschloch', 'schlecht', 'schlechte', 'schlechter',
    'schlechtes', 'mist', 'kacke', 'verdammt', 'müll', 'schrott', 'hässlich', 'dumm', 'blöd', 'doof', 'nervt', 'schrecklich',
    'furchtbar', 'gefällt mir nicht', 'enttäuscht', 'shit', 'fuck', 'fucking', 'damn', 'crap', 'wtf', 'trash', 'garbage',
    'ugly', 'terrible', 'awful', 'sucks', 'stupid', "i don't like it",
  ],
  hirn: [
    'ultrathink', 'think hard', 'think harder', 'think', 'denk nach', 'denk gut nach', 'denk genau nach', 'überleg',
    'überleg gut', 'big brain', 'find andere', 'be creative', 'sei kreativ', 'deep dive',
  ],
  ruhe: [
    'take your time', 'lass dir zeit', 'step by step', 'think step by step', 'schritt für schritt', 'take a deep breath',
    'in ruhe', 'no rush', 'kein stress',
  ],
  vibe: ['vibe', 'vibes', 'vibing', 'good vibes'],
  cool: ['cool', 'coole', 'cooler', 'nice', 'sick', 'yk', 'goated', 'ez', 'easy'],
  feuer: ['fire', 'geil', 'geile', 'geiler', 'krass', 'krasse', 'krasser', 'insane', 'crazy', 'heftig', 'mega'],
  malen: [
    'make it pop', 'make it better', 'make it cool', 'make it look good', 'make it beautiful', 'mach es schöner',
    'mach schöner', 'mach es besser', 'mach besser', 'clean', 'modern', 'sexy', 'aesthetic',
  ],
  party: ['wow', 'animationen', 'animations', 'party', 'geschafft', 'it works', 'es klappt'],
  bitte: ['bitte', 'bitte bitte', 'please', 'pls', 'plz'],
  liebe: [
    'danke', 'dankeschön', 'thanks', 'thank you', 'thx', 'ty', 'ich liebe dich', 'i love you', 'good job', 'gut gemacht',
    'ehrenmann', 'bester mann',
  ],
}

export const BUILT_IN: Record<string, string> = Object.fromEntries(
  Object.entries(GROUPS).flatMap(([effect, list]) =>
    list.map(phrase => [phrase, effect] as const),
  ),
)
