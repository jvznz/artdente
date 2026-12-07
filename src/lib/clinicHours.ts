/**
 * Horário real da clínica, no fuso de Belém, para mostrar "aberto agora" no site.
 * Se o horário mudar, edite só SCHEDULE.
 */

type Slot = [number, number]; // minutos desde 00:00

// 0 = domingo ... 6 = sábado
export const SCHEDULE: Record<number, Slot[]> = {
  0: [],
  1: [[480, 720], [840, 1080]],
  2: [[480, 720], [840, 1080]],
  3: [[480, 720], [840, 1080]],
  4: [[480, 720], [840, 1080]],
  5: [[480, 720], [840, 1080]],
  6: [[480, 720]],
};

export const WEEK = [
  { day: 1, short: 'Seg' },
  { day: 2, short: 'Ter' },
  { day: 3, short: 'Qua' },
  { day: 4, short: 'Qui' },
  { day: 5, short: 'Sex' },
  { day: 6, short: 'Sáb' },
  { day: 0, short: 'Dom' },
];

const DAY_NAMES = ['domingo', 'segunda', 'terça', 'quarta', 'quinta', 'sexta', 'sábado'];

export function fmtHour(min: number): string {
  const h = Math.floor(min / 60);
  const m = min % 60;
  return m ? `${h}h${String(m).padStart(2, '0')}` : `${h}h`;
}

export function slotsLabel(day: number): string {
  const slots = SCHEDULE[day];
  if (!slots.length) return 'Fechado';
  return slots.map(([a, b]) => `${fmtHour(a)} às ${fmtHour(b)}`).join(' e ');
}

export function belemNow(date = new Date()) {
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone: 'America/Belem',
    weekday: 'short',
    hour: 'numeric',
    minute: 'numeric',
    hourCycle: 'h23',
  }).formatToParts(date);
  const get = (t: string) => parts.find((p) => p.type === t)?.value ?? '0';
  const day = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(get('weekday'));
  return { day, minutes: Number(get('hour')) * 60 + Number(get('minute')) };
}

export interface OpenStatus {
  open: boolean;
  text: string;
  today: number;
}

export function getOpenStatus(date = new Date()): OpenStatus {
  const { day, minutes } = belemNow(date);
  const current = SCHEDULE[day].find(([a, b]) => minutes >= a && minutes < b);
  if (current) {
    return { open: true, today: day, text: `Aberto agora, até as ${fmtHour(current[1])}` };
  }

  const laterToday = SCHEDULE[day].find(([a]) => a > minutes);
  if (laterToday) {
    return { open: false, today: day, text: `Fechado agora. Abre hoje às ${fmtHour(laterToday[0])}` };
  }

  for (let i = 1; i <= 7; i++) {
    const next = (day + i) % 7;
    if (SCHEDULE[next].length) {
      const when = i === 1 ? 'amanhã' : DAY_NAMES[next];
      return {
        open: false,
        today: day,
        text: `Fechado agora. Abre ${when} às ${fmtHour(SCHEDULE[next][0][0])}`,
      };
    }
  }
  return { open: false, today: day, text: 'Fechado agora' };
}
