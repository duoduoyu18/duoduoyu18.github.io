(() => {
  if (!/MicroMessenger/i.test(navigator.userAgent)) return;
  const link = document.querySelector('.hero-links a[rel="me"]');
  if (!link) return;
  const zh = document.documentElement.lang.startsWith('zh');
  const panel = document.createElement('div');
  panel.id = 'linkedin-profile';
  panel.hidden = true;
  panel.style.cssText = 'margin-top:.65em;line-height:1.6;overflow-wrap:anywhere';
  const address = document.createElement('div');
  address.textContent = link.href;
  address.style.cssText = 'user-select:all;-webkit-user-select:all';
  const hint = document.createElement('div');
  hint.setAttribute('role', 'status');
  const manual = zh ? '请长按上方网址复制，粘贴到手机浏览器中打开。' :
    'Press and hold the URL to copy it, then paste it into your browser.';
  async function copy() {
    hint.textContent = manual;
    try {
      await navigator.clipboard.writeText(link.href);
      hint.textContent = zh ? '已复制领英主页链接，请粘贴到手机浏览器中打开。' :
        'Profile link copied. Paste it into your browser.';
    } catch {
      // WeChat may disable clipboard access. Keep the URL selectable.
    }
  }
  panel.append(address, hint);
  link.after(panel);
  link.setAttribute('aria-controls', panel.id);
  link.setAttribute('aria-expanded', 'false');
  link.addEventListener('click', event => {
    event.preventDefault();
    panel.hidden = false;
    link.setAttribute('aria-expanded', 'true');
    copy();
  });
})();
