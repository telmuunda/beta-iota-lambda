const SUPERSCRIPT = '⁰¹²³⁴⁵⁶⁷⁸⁹';

/**
 * Read a typed number the way students write it: `14.4`, `14,4`, `3.2e3`, `3.2*10^3`, `3,2·10³`,
 * `10^5`, `−4.9`. A comma can mean a decimal point (Mongolia) or thousands (`3,178`), so the result
 * lists every reasonable reading. Empty when it is not a number.
 */
export function parseNumber(raw: string): number[] {
  const s = raw
    .replace(/\s+/g, '')
    .replace(/[−–]/g, '-')
    .replace(/[⁻⁰¹²³⁴⁵⁶⁷⁸⁹]+/g, (run) => '^' + [...run].map((c) => (c === '⁻' ? '-' : SUPERSCRIPT.indexOf(c))).join(''))
    .replace(/[×xх·⋅*]10\^?\(?([-+]?\d+)\)?$/i, 'e$1')
    .replace(/^([-+]?)10\^\(?([-+]?\d+)\)?$/, '$11e$2');

  const readings = [s.replace(',', '.')];
  if (/^[-+]?[1-9]\d{0,2}(,\d{3})+(?![\d,])/.test(s)) readings.push(s.replace(/,/g, ''));
  return readings.filter((r) => /^[-+]?(\d+\.?\d*|\.\d+)(e[-+]?\d+)?$/i.test(r)).map(Number);
}
