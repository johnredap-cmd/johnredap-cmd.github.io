/**
 * The page is static HTML. This file adds four small behaviours and nothing
 * else: theme, scroll progress, the active index entry, and the two contact
 * controls. No framework, no rendering layer.
 */

const root = document.documentElement;
const THEME_KEY = 'theme';

/* Theme ------------------------------------------------------------------ */

const themeButton = document.querySelector<HTMLButtonElement>('[data-theme-toggle]');
const themeLabel = document.querySelector<HTMLElement>('[data-theme-label]');

function setTheme(theme: 'paper' | 'ink'): void {
  root.dataset.theme = theme;
  if (themeButton) themeButton.setAttribute('aria-pressed', String(theme === 'ink'));
  if (themeLabel) themeLabel.textContent = theme === 'ink' ? 'Paper' : 'Ink';
}

setTheme(root.dataset.theme === 'ink' ? 'ink' : 'paper');

themeButton?.addEventListener('click', () => {
  const next = root.dataset.theme === 'ink' ? 'paper' : 'ink';
  setTheme(next);
  try {
    localStorage.setItem(THEME_KEY, next);
  } catch {
    /* storage can be blocked; the theme still applies for this visit */
  }
});

/* Scroll progress and the active index entry ----------------------------- */

const progress = document.querySelector<HTMLElement>('[data-progress]');
const indexLinks = Array.from(document.querySelectorAll<HTMLAnchorElement>('.index a'));
const targets = indexLinks
  .map((link) => {
    const id = link.hash.slice(1);
    const section = id ? document.getElementById(id) : null;
    return section ? { link, section } : null;
  })
  .filter((entry): entry is { link: HTMLAnchorElement; section: HTMLElement } => entry !== null);

let ticking = false;

function update(): void {
  ticking = false;

  const scrollable = document.documentElement.scrollHeight - window.innerHeight;
  if (progress) {
    const ratio = scrollable > 0 ? Math.min(1, Math.max(0, window.scrollY / scrollable)) : 0;
    progress.style.transform = `scaleX(${ratio})`;
  }

  // The current section is the last one whose top has passed the upper third
  // of the viewport. Reading the DOM is cheaper than an observer here and
  // never leaves two entries active at once.
  const line = window.innerHeight * 0.34;
  let current: HTMLAnchorElement | null = null;
  for (const { link, section } of targets) {
    if (section.getBoundingClientRect().top <= line) current = link;
  }
  if (window.scrollY < 8 && targets[0]) current = null;

  for (const { link } of targets) {
    if (link === current) link.setAttribute('aria-current', 'true');
    else link.removeAttribute('aria-current');
  }

  // On narrow screens the index scrolls sideways; keep the active entry in view.
  if (current) {
    const nav = current.closest<HTMLElement>('.index');
    if (nav && nav.scrollWidth > nav.clientWidth + 2) {
      const linkBox = current.getBoundingClientRect();
      const navBox = nav.getBoundingClientRect();
      if (linkBox.left < navBox.left || linkBox.right > navBox.right) {
        nav.scrollLeft += linkBox.left - navBox.left - 12;
      }
    }
  }
}

function schedule(): void {
  if (ticking) return;
  ticking = true;
  requestAnimationFrame(update);
}

window.addEventListener('scroll', schedule, { passive: true });
window.addEventListener('resize', schedule, { passive: true });
update();

/* Copy the email address -------------------------------------------------- */

async function copyText(value: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(value);
    return true;
  } catch {
    /* fall through to the older path */
  }
  const field = document.createElement('textarea');
  field.value = value;
  field.setAttribute('readonly', '');
  field.style.position = 'fixed';
  field.style.opacity = '0';
  document.body.append(field);
  field.select();
  let copied = false;
  try {
    copied = document.execCommand('copy');
  } catch {
    copied = false;
  }
  field.remove();
  return copied;
}

for (const button of document.querySelectorAll<HTMLButtonElement>('[data-copy]')) {
  const original = button.textContent ?? 'Copy address';
  button.addEventListener('click', async () => {
    const value = button.dataset.copy ?? '';
    const copied = await copyText(value);
    button.textContent = copied ? 'Copied' : 'Copy failed';
    window.setTimeout(() => {
      button.textContent = original;
    }, 2200);
  });
}

/* Contact form: builds a mailto, sends nothing ---------------------------- */

const compose = document.querySelector<HTMLFormElement>('[data-compose]');
const statusEl = document.querySelector<HTMLElement>('[data-status]');

compose?.addEventListener('submit', (event) => {
  event.preventDefault();
  if (!compose.reportValidity()) return;

  const data = new FormData(compose);
  const name = String(data.get('from') ?? '').trim();
  const subject = String(data.get('subject') ?? '').trim() || 'From your site';
  const message = String(data.get('message') ?? '').trim();
  const body = name ? `${message}\n\n${name}` : message;
  const href =
    'mailto:johnredap@gmail.com' +
    `?subject=${encodeURIComponent(subject)}` +
    `&body=${encodeURIComponent(body)}`;

  if (statusEl) {
    statusEl.textContent = 'Opening your mail client. Nothing has been sent from this site.';
  }
  window.location.href = href;
});
