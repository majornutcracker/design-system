import "@testing-library/jest-dom/vitest";

// jsdom has no modal dialogs. This covers what the component relies on: the
// `open` attribute and the asynchronous `close` event.
if (!HTMLDialogElement.prototype.showModal) {
  HTMLDialogElement.prototype.showModal = function showModal() {
    this.setAttribute("open", "");
  };
  HTMLDialogElement.prototype.close = function close() {
    this.removeAttribute("open");
    queueMicrotask(() => this.dispatchEvent(new Event("close")));
  };
}
