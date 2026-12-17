import type { CategoryMode } from './timeline';

const STORAGE_KEY = 'arsenal.modern-art.mode.v1';
const DEFAULT_MODE: CategoryMode = 'theme';

const listeners = new Set<() => void>();
let snapshot: CategoryMode = DEFAULT_MODE;
let loaded = false;

function parse(raw: string | null): CategoryMode {
  return raw === 'movement' || raw === 'theme' ? raw : DEFAULT_MODE;
}

/** 訂閱分類方式的變動；同分頁的寫入與跨分頁的 storage 事件都會通知。 */
export function subscribe(listener: () => void): () => void {
  listeners.add(listener);
  const onStorage = (event: StorageEvent) => {
    if (event.key !== STORAGE_KEY) return;
    snapshot = parse(event.newValue);
    loaded = true;
    listener();
  };
  window.addEventListener('storage', onStorage);

  return () => {
    listeners.delete(listener);
    window.removeEventListener('storage', onStorage);
  };
}

export function getSnapshot(): CategoryMode {
  if (!loaded) {
    try {
      snapshot = parse(window.localStorage.getItem(STORAGE_KEY));
    } catch {
      snapshot = DEFAULT_MODE;
    }
    loaded = true;
  }
  return snapshot;
}

/** SSR 時一律用預設的策展主題。 */
export function getServerSnapshot(): CategoryMode {
  return DEFAULT_MODE;
}

export function saveMode(mode: CategoryMode): void {
  snapshot = mode;
  loaded = true;
  try {
    window.localStorage.setItem(STORAGE_KEY, mode);
  } catch {
    // 無痕模式或儲存空間被封鎖時，只在本次瀏覽生效
  }
  listeners.forEach((listener) => listener());
}
