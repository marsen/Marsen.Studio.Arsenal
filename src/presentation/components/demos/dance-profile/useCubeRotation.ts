import { useCallback, useEffect, useRef, useState, type MouseEvent, type PointerEvent } from 'react';
import { interpolateView, rotateByDrag, type View } from './projection';

const ENTRANCE_TURN = 100;
const ENTRANCE_MS = 900;
const HOME_MS = 600;
const TURN_MS = 250;
/** 立方體露出這個比例才播進場動畫。 */
const ENTRANCE_VISIBLE = 0.4;
/** 移動超過這個距離才算拖曳，以內算點擊。 */
const DRAG_THRESHOLD = 6;

export const prefersReducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const easeOut = (t: number) => 1 - (1 - t) ** 3;

type Drag = {
  pointerId: number;
  x: number;
  y: number;
  moved: boolean;
  /** 因為按下而中斷或還沒播的動畫目標。 */
  interrupted: View | null;
};

/** 立方體的角度狀態：拖曳、按鈕、歸位與進場動畫。只在瀏覽器端使用（SSR 一律是介紹頁）。 */
export function useCubeRotation(home: View) {
  const [view, setView] = useState<View>(() =>
    prefersReducedMotion() ? home : { ...home, yaw: home.yaw - ENTRANCE_TURN },
  );
  const containerRef = useRef<HTMLDivElement>(null);
  const currentRef = useRef(view);
  const targetRef = useRef(view);
  const frameRef = useRef<number | null>(null);
  const dragRef = useRef<Drag | null>(null);
  const draggedRef = useRef(false);
  const rotatedRef = useRef(false);

  const apply = useCallback((next: View) => {
    currentRef.current = next;
    setView(next);
  }, []);

  /** 停下動畫；有動畫在播才回傳原本要去的角度。 */
  const stop = useCallback((): View | null => {
    if (frameRef.current === null) return null;
    cancelAnimationFrame(frameRef.current);
    frameRef.current = null;
    return targetRef.current;
  }, []);

  const animateTo = useCallback(
    (target: View, duration: number) => {
      stop();
      targetRef.current = target;
      if (prefersReducedMotion()) {
        apply(target);
        return;
      }
      const from = currentRef.current;
      let start: number | null = null;
      const step = (now: number) => {
        start ??= now;
        const progress = Math.min(1, (now - start) / duration);
        apply(interpolateView(from, target, easeOut(progress)));
        frameRef.current = progress < 1 ? requestAnimationFrame(step) : null;
      };
      frameRef.current = requestAnimationFrame(step);
    },
    [apply, stop],
  );

  // 進場：捲到看得見時轉到自己的位置，只播一次；使用者已經自己轉過就不播
  const { yaw, pitch } = home;
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.intersectionRatio < ENTRANCE_VISIBLE) return;
        observer.disconnect();
        if (rotatedRef.current) return;
        const target = { yaw, pitch };
        // 正按著時先不播，沒有拖曳就放開的話會補播
        if (dragRef.current) dragRef.current.interrupted = target;
        else animateTo(target, ENTRANCE_MS);
      },
      { threshold: ENTRANCE_VISIBLE },
    );
    observer.observe(container);
    return () => {
      observer.disconnect();
      stop();
    };
  }, [animateTo, stop, yaw, pitch]);

  /** 放開或中斷：沒有真的拖曳時，把被打斷的動畫播完，不要停在一半的角度。 */
  const endDrag = () => {
    const drag = dragRef.current;
    dragRef.current = null;
    if (drag && !drag.moved && drag.interrupted) animateTo(drag.interrupted, HOME_MS);
  };

  const onPointerDown = (event: PointerEvent<HTMLDivElement>) => {
    if (!event.isPrimary || event.button !== 0) return;
    draggedRef.current = false;
    dragRef.current = {
      pointerId: event.pointerId,
      x: event.clientX,
      y: event.clientY,
      moved: false,
      interrupted: stop(),
    };
  };

  const onPointerMove = (event: PointerEvent<HTMLDivElement>) => {
    const drag = dragRef.current;
    if (!drag || drag.pointerId !== event.pointerId) return;
    if (event.buttons === 0) {
      // 在立方體外面放開，收不到 pointerup
      endDrag();
      return;
    }
    const dx = event.clientX - drag.x;
    // 觸控的上下滑動留給頁面捲動
    const dy = event.pointerType === 'mouse' ? event.clientY - drag.y : 0;
    if (!drag.moved) {
      if (Math.hypot(dx, dy) <= DRAG_THRESHOLD) return;
      drag.moved = true;
      draggedRef.current = true;
      rotatedRef.current = true;
      event.currentTarget.setPointerCapture(event.pointerId);
    }
    drag.x = event.clientX;
    drag.y = event.clientY;
    const next = rotateByDrag(currentRef.current, dx, dy);
    targetRef.current = next;
    apply(next);
  };

  /** pointercancel 代表手指其實是在捲動頁面，處理方式和放開一樣。 */
  const onPointerEnd = (event: PointerEvent<HTMLDivElement>) => {
    if (dragRef.current?.pointerId === event.pointerId) endDrag();
  };

  /** 拖曳結束時的 click 不算點徽章；鍵盤觸發的 click（detail 為 0）一律放行。 */
  const onClickCapture = (event: MouseEvent<HTMLDivElement>) => {
    if (!draggedRef.current || event.detail === 0) return;
    event.preventDefault();
    event.stopPropagation();
  };

  const turn = (degrees: number) => {
    rotatedRef.current = true;
    // 從目標角度累加，連按時每一下都算數
    const target = targetRef.current;
    animateTo({ ...target, yaw: target.yaw + degrees }, TURN_MS);
  };

  const lookFrom = (target: View) => {
    rotatedRef.current = true;
    animateTo(target, HOME_MS);
  };

  return {
    view,
    containerRef,
    dragHandlers: { onPointerDown, onPointerMove, onPointerUp: onPointerEnd, onPointerCancel: onPointerEnd, onClickCapture },
    turn,
    lookFrom,
  };
}
