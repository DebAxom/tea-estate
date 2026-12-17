/** Format a byte count into a human-readable size string (e.g. "3.1 MB"). */
export function formatBytes(bytes?: number): string {
	if (!bytes || bytes <= 0) return '';
	if (bytes < 1024) return `${bytes} B`;
	const kb = bytes / 1024;
	if (kb < 1024) return `${Math.round(kb)} KB`;
	const mb = kb / 1024;
	return `${mb.toFixed(1)} MB`;
}

/** Format an ISO or HTTP date string as DD MMM YYYY. */
export function formatDate(dateInput?: string): string {
	if (!dateInput) return '';
	const parsed = new Date(dateInput);
	if (Number.isNaN(parsed.getTime())) return dateInput;
	return new Intl.DateTimeFormat('en-IN', {
		day: 'numeric',
		month: 'short',
		year: 'numeric'
	}).format(parsed);
}
