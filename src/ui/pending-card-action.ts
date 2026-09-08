// Card transitions may finish only while their view/session is still current.
export class PendingCardAction {
  private timer: number | undefined;

  public get pending(): boolean {
    return this.timer !== undefined;
  }

  public schedule(delay: number, finish: () => void): void {
    this.cancel();
    this.timer = window.setTimeout(() => {
      this.timer = undefined;
      finish();
    }, delay);
  }

  public cancel(): void {
    if (this.timer === undefined) return;
    window.clearTimeout(this.timer);
    this.timer = undefined;
  }
}
