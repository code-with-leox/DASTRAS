// Telegram WebApp Helper

export function isTelegramWebApp(): boolean {
  return typeof window !== 'undefined' && Boolean(window.Telegram?.WebApp?.initData);
}

export function getTelegramWebApp() {
  if (typeof window !== 'undefined' && window.Telegram?.WebApp) {
    return window.Telegram.WebApp;
  }
  return null;
}

export function initTelegramApp() {
  const tg = getTelegramWebApp();
  if (tg) {
    try {
      tg.ready();
      tg.expand();
      if (tg.setHeaderColor) tg.setHeaderColor('#0f172a');
      if (tg.setBackgroundColor) tg.setBackgroundColor('#f8fafc');
    } catch (e) {
      console.warn('Telegram WebApp init warning:', e);
    }
  }
}

export function triggerHaptic(type: 'light' | 'medium' | 'heavy' | 'success' | 'warning' | 'error' = 'light') {
  const tg = getTelegramWebApp();
  if (tg?.HapticFeedback) {
    try {
      if (['success', 'warning', 'error'].includes(type)) {
        tg.HapticFeedback.notificationOccurred(type as 'success' | 'warning' | 'error');
      } else {
        tg.HapticFeedback.impactOccurred(type as 'light' | 'medium' | 'heavy');
      }
    } catch {
      // ignore
    }
  }
}

export function openTelegramLink(url: string) {
  const tg = getTelegramWebApp();
  if (tg?.openTelegramLink) {
    try {
      tg.openTelegramLink(url);
      return;
    } catch {
      // fallback
    }
  }
  if (typeof window !== 'undefined') {
    window.location.href = url;
  }
}

export function setTelegramBackButton(visible: boolean, onClickHandler?: () => void) {
  const tg = getTelegramWebApp();
  if (tg?.BackButton) {
    try {
      if (visible) {
        tg.BackButton.show();
        if (onClickHandler) {
          tg.BackButton.onClick(onClickHandler);
        }
      } else {
        tg.BackButton.hide();
      }
    } catch {
      // ignore
    }
  }
}
