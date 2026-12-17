export type Tone = 'dark' | 'light';

const STORAGE_KEY = 'arsenal.modern-art.tone.v1';
const DEFAULT_TONE: Tone = 'dark';

const listeners = new Set<() => void>();
let snapshot: Tone = DEFAULT_TONE;
let loaded = false;

function parse(raw: string | null): Tone {
  return raw === 'light' || raw === 'dark' ? raw : DEFAULT_TONE;
}

/** 訂閱暗／亮色的變動；同分頁的寫入與跨分頁的 storage 事件都會通知。 */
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

export function getSnapshot(): Tone {
  if (!loaded) {
    try {
      snapshot = parse(window.localStorage.getItem(STORAGE_KEY));
    } catch {
      snapshot = DEFAULT_TONE;
    }
    loaded = true;
  }
  return snapshot;
}

/** SSR 時一律用預設的暗色。 */
export function getServerSnapshot(): Tone {
  return DEFAULT_TONE;
}

export function saveTone(tone: Tone): void {
  snapshot = tone;
  loaded = true;
  try {
    window.localStorage.setItem(STORAGE_KEY, tone);
  } catch {
    // 無痕模式或儲存空間被封鎖時，只在本次瀏覽生效
  }
  listeners.forEach((listener) => listener());
}
