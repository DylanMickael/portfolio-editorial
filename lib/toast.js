// A short status message at the bottom of the screen.
export function toast(message) {
  let el = document.getElementById('toast');
  if (!el) {
    el = Object.assign(document.createElement('div'), { id: 'toast', className: 'toast' });
    el.setAttribute('role', 'status');
    document.body.append(el);
  }
  el.textContent = message;
  el.classList.add('on');
  clearTimeout(el.hideTimer);
  el.hideTimer = setTimeout(() => el.classList.remove('on'), 2200);
}
