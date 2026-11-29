import { describe, expect, it, vi } from 'vitest';
import { copyWithExecCommand } from './share-runtime';

type FakeTextarea = HTMLTextAreaElement & { removed: boolean };

function textarea() {
  const area = {
    value: '',
    removed: false,
    select: vi.fn(),
    remove: vi.fn(function (this: FakeTextarea) {
      this.removed = true;
    }),
  } as unknown as FakeTextarea;
  return area;
}

describe('share runtime copy fallback', () => {
  it('returns true and cleans up after execCommand succeeds', () => {
    const area = textarea();
    const execCommand = vi.fn(() => true);

    const result = copyWithExecCommand('hello', () => area, execCommand);

    expect(result).toBe(true);
    expect(area.value).toBe('hello');
    expect(area.select).toHaveBeenCalledOnce();
    expect(execCommand).toHaveBeenCalledWith('copy');
    expect(area.remove).toHaveBeenCalledOnce();
    expect(area.removed).toBe(true);
  });

  it('returns false and cleans up when execCommand reports failure', () => {
    const area = textarea();

    const result = copyWithExecCommand('hello', () => area, () => false);

    expect(result).toBe(false);
    expect(area.remove).toHaveBeenCalledOnce();
  });

  it('returns false and cleans up when selection or command throws', () => {
    const area = textarea();
    const select = vi.fn(() => {
      throw new Error('selection blocked');
    });
    area.select = select as unknown as HTMLTextAreaElement['select'];

    expect(copyWithExecCommand('hello', () => area, () => true)).toBe(false);
    expect(area.remove).toHaveBeenCalledOnce();
  });

  it('returns false when textarea creation throws', () => {
    expect(copyWithExecCommand('hello', () => {
      throw new Error('dom unavailable');
    }, () => true)).toBe(false);
  });
});
