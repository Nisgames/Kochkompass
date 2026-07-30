import { describe, expect, it, vi } from 'vitest';
import { render } from 'vitest-browser-svelte';
import TagPill from './TagPill.svelte';

describe('TagPill', () => {
	it('renders as static text by default', async () => {
		const screen = render(TagPill, { tag: 'vegan' });
		await expect.element(screen.getByText('vegan')).toBeVisible();
		await expect.element(screen.getByRole('button')).not.toBeInTheDocument();
	});

	it('renders as a clickable button when interactive and calls onclick', async () => {
		const onclick = vi.fn();
		const screen = render(TagPill, { tag: 'schnell', interactive: true, onclick });

		await screen.getByRole('button', { name: 'schnell' }).click();

		expect(onclick).toHaveBeenCalledOnce();
	});
});
