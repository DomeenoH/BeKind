import { describe, expect, it } from 'vitest';
import { categories } from './law-types';
import { howToUse, site } from './site';
import { cast, characters } from './characters';
import { getLawIconName, lawIconNames } from './law-icons';
import { orderedLaws } from './laws';

describe('site chrome', () => {
  it('category registry defines each ID once', () => {
    const categoryIds = categories.map((category) => category.id);
    expect(new Set(categoryIds).size).toBe(categoryIds.length);
  });

  it('gives every law a distinct glyph name', () => {
    expect(Object.keys(lawIconNames)).toHaveLength(orderedLaws.length);
    orderedLaws.forEach((law) => {
      expect(getLawIconName(law.slug), law.slug).toBeTruthy();
    });
  });

  it('fails fast when a law slug has no icon', () => {
    expect(() => getLawIconName('missing-law')).toThrow('Missing icon mapping for law slug: missing-law');
  });

  it('groups every law into exactly one category', () => {
    const grouped = categories.flatMap((category) =>
      orderedLaws.filter((law) => law.category === category.id),
    );

    expect(grouped).toHaveLength(orderedLaws.length);
    expect(new Set(grouped.map((law) => law.slug)).size).toBe(orderedLaws.length);
  });

  it('keeps the site copy free of emoji icons', () => {
    const copy = JSON.stringify({ site, cast, howToUse, categories });
    expect(copy).not.toMatch(/\p{Extended_Pictographic}/u);
  });

  it('derives cast entries from the character registry in registry order', () => {
    expect(cast).toEqual(Object.entries(characters).map(([id, person]) => ({ id, ...person })));
  });

  it('states the real total in the hero eyebrow and description', () => {
    expect(site.eyebrow).toContain(String(orderedLaws.length));
    expect(site.description).toContain(`${orderedLaws.length} 条`);
  });

  it('keeps the reading steps numbered in order', () => {
    expect(howToUse.map((step) => step.step)).toEqual(['01', '02', '03']);
  });
});
