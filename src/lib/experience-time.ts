import { experience, type ExperienceItem } from "@/data/experience";

const MONTHS = [
  "jan", "fev", "mar", "abr", "mai", "jun",
  "jul", "ago", "set", "out", "nov", "dez",
];

function parse(ym: string) {
  const [y, m] = ym.split("-").map(Number);
  return y * 12 + (m - 1);
}

function nowIndex() {
  const d = new Date();
  return d.getFullYear() * 12 + d.getMonth();
}

function label(ym: string) {
  const [y, m] = ym.split("-").map(Number);
  return `${MONTHS[m - 1]} ${y}`;
}

/** "ago 2024 → jul 2026" ou "set 2026 → presente". */
export function formatPeriod(item: ExperienceItem) {
  return `${label(item.start)} → ${item.end ? label(item.end) : "presente"}`;
}

/** Meses trabalhados (ambos os meses inclusos), somando todos os empregos. */
export function totalMonths() {
  return experience.reduce((sum, item) => {
    const end = item.end ? parse(item.end) : nowIndex();
    return sum + Math.max(0, end - parse(item.start) + 1);
  }, 0);
}

/** "2+ anos", calculado a partir do histórico. */
export function experienceShort() {
  const years = Math.floor(totalMonths() / 12);
  return years >= 1 ? `${years}+ ${years === 1 ? "ano" : "anos"}` : `${totalMonths()} meses`;
}
