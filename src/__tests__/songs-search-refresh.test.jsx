import { describe, it, expect } from 'vitest';
import { render, screen, fireEvent, act } from '@testing-library/react';
import Songs from '@/features/songs/Songs';

// A search ranks by best match, so its results used to be grouped into letter
// runs like A, B, A. Two sections with the same key made React keep the old
// "A" section on screen after the next search (reported 20 Dec 2026).
const TITLES = ['Another Lord', 'Beta Lord', 'Alpha', 'Better Is One Day', 'Cornerstone'];
const songs = TITLES.map((title, i) => ({ id: String(i), title, artist: title === 'Alpha' ? 'Lord Band' : '', sections: [] }));

const shown = () => screen.queryAllByText(new RegExp(`^(${TITLES.join('|')})$`)).map(n => n.textContent).sort();
const search = async (value) => {
  await act(async () => { fireEvent.change(screen.getByLabelText('Search title, artist, lyrics'), { target: { value } }); });
};

describe('Songs search', () => {
  it('drops the old results when the next search starts with another letter', async () => {
    render(<Songs songs={songs} setlists={[]} readOnly />);
    await search('lord');
    expect(shown()).toEqual(['Alpha', 'Another Lord', 'Beta Lord']);
    await search('better');
    expect(shown()).toEqual(['Better Is One Day']);
    await search('');
    expect(shown()).toHaveLength(TITLES.length);
    await search('corner');
    expect(shown()).toEqual(['Cornerstone']);
  });
});
