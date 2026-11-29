export function copyWithExecCommand(
  text: string,
  createTextarea: () => HTMLTextAreaElement,
  execCommand: (command: string) => boolean,
): boolean {
  let area: HTMLTextAreaElement | undefined;

  try {
    area = createTextarea();
    area.value = text;
    area.select();
    return execCommand('copy');
  } catch {
    return false;
  } finally {
    try {
      area?.remove();
    } catch {
      // Cleanup failures should never escape the copy action.
    }
  }
}
