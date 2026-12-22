export const DEFAULT_BASES = { REM: '16', EM: '16', '%': '1024', BASE: '8' };
export const UNITS = [
  { value: 'PX', label: 'Pixels' },
  { value: 'REM', label: 'Root font' },
  { value: 'EM', label: 'Font size' },
  { value: '%', label: 'Container' },
  { value: 'BASE', label: 'Base unit' },
];

export function basesAreValid(bases) {
  return Object.keys(DEFAULT_BASES).every(unit => {
    const value = Number(bases[unit]);
    return bases[unit] !== '' && Number.isFinite(value) && value > 0;
  });
}

export function convert(value, from, to, bases) {
  const normalized = value.trim().replace(',', '.');
  if (!normalized || !basesAreValid(bases)) return '';
  const number = Number(normalized);
  if (!Number.isFinite(number)) return '';
  const factor = unit => unit === 'PX' ? 1 : Number(bases[unit]) * (unit === '%' ? 0.01 : 1);
  const converted = number * factor(from) / factor(to);
  if (!Number.isFinite(converted)) return '';
  return String(Number(converted.toFixed(3)));
}

export function describeBases(from, to, bases) {
  const units = [...new Set([from, to].filter(unit => unit !== 'PX'))];
  if (!units.length) return 'PX → PX · no base needed';
  return units.map(unit => unit === '%'
    ? `100% = ${bases[unit]}px`
    : `1 ${unit.toLowerCase()} = ${bases[unit]}px`).join(' · ');
}
