const escape = value => `"${String(value ?? '').replace(/"/g, '""')}"`;

export function downloadCsv(filename, rows, columns) {
  const header = columns.map(column => escape(column.label)).join(',');
  const body = rows.map(row => columns.map(column => escape(column.value(row))).join(',')).join('\n');
  const blob = new Blob([`\ufeff${header}\n${body}`], { type: 'text/csv;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = Object.assign(document.createElement('a'), { href: url, download: filename });
  link.click();
  URL.revokeObjectURL(url);
}
