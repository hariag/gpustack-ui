import { useIntl, useLocation } from '@umijs/max';
import { Tooltip } from 'antd';
import {
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type KeyboardEvent,
  type PointerEvent
} from 'react';
import FlashMascot from './flash-mascot';
import styles from './index.module.less';

const size = 68;
const margin = 18;
type Position = { left: number; top: number };

function position(left: number, top: number): Position {
  const clamp = (value: number, space: number) =>
    Math.max(margin, Math.min(value, space - margin - size));
  return {
    left: clamp(left, window.innerWidth),
    top: clamp(top, window.innerHeight)
  };
}

// Look through the launcher, including the edge of the hit area. Avoid a
// floating send button or the last interactive control in a parameter panel.
function defaultPosition(element: HTMLButtonElement) {
  const base = position(window.innerWidth, window.innerHeight);
  if (!document.elementsFromPoint) return base;
  const active =
    'button,a[href],input,textarea,select,[role=button],[role=switch],[role=combobox],.ant-pagination,.ant-select,.ant-form-item-control,.ant-slider';
  for (let step = 0; step < 7; step++) {
    const next = position(base.left, base.top - step * 60);
    const blocked = [4, 34, 64].some((x) =>
      [4, 22, 42, 64].some((y) =>
        document
          .elementsFromPoint(next.left + x, next.top + y)
          .some((node) => !element.contains(node) && !!node.closest(active))
      )
    );
    if (!blocked) return next;
  }
  return base;
}

type Drag = Position & { x: number; y: number; id: number; moved: boolean };

export default function AssistantLauncher({
  open,
  sending,
  onToggle,
  onSide
}: {
  open: boolean;
  sending: boolean;
  onToggle: () => void;
  onSide: (left: boolean) => void;
}) {
  const intl = useIntl();
  const { key } = useLocation();
  const t = (name: string) => intl.formatMessage({ id: 'assistant.' + name });
  const element = useRef<HTMLButtonElement>(null);
  const drag = useRef<Drag>();
  const suppressClick = useRef(false);
  const [hover, setHover] = useState(false);
  const [unread, setUnread] = useState(false);
  const previouslySending = useRef(sending);
  const [anchor, setAnchor] = useState<{ left: boolean; y: number }>();
  const [point, setPoint] = useState<Position>();
  useEffect(() => {
    if (open) setUnread(false);
    else if (previouslySending.current && !sending) setUnread(true);
    previouslySending.current = sending;
  }, [open, sending]);
  useLayoutEffect(() => {
    if (open) {
      setHover(false);
      return;
    }
    const update = () => {
      if (drag.current || !element.current) return;
      const next = anchor
        ? position(
            anchor.left ? 0 : window.innerWidth,
            anchor.y * window.innerHeight
          )
        : defaultPosition(element.current);
      setPoint((old) =>
        old?.left === next.left && old?.top === next.top ? old : next
      );
    };
    update();
    // Let lazy route content and asynchronously loaded parameter controls settle.
    const timers = anchor
      ? []
      : [450, 1800, 3400].map((wait) => window.setTimeout(update, wait));
    window.addEventListener('resize', update);
    // Paging controls can mount after a slow list request has completed.
    let timer: number | undefined;
    const observer = anchor
      ? undefined
      : new window.MutationObserver((changes) => {
          if (
            timer !== undefined ||
            !changes.some((change) =>
              [...change.addedNodes, ...change.removedNodes].some(
                (node) =>
                  node instanceof window.Element &&
                  (node.matches('.ant-pagination') ||
                    node.querySelector('.ant-pagination'))
              )
            )
          )
            return;
          timer = window.setTimeout(() => {
            timer = undefined;
            update();
          }, 140);
        });
    observer?.observe(document.body, { childList: true, subtree: true });
    return () => {
      observer?.disconnect();
      window.clearTimeout(timer);
      timers.forEach((timer) => window.clearTimeout(timer));
      window.removeEventListener('resize', update);
    };
  }, [anchor, open, key]);

  const remember = (left: boolean, top: number) => {
    onSide(left);
    setAnchor({ left, y: top / Math.max(window.innerHeight, 1) });
  };
  const start = (e: PointerEvent<HTMLButtonElement>) => {
    if (e.button !== 0 || !e.isPrimary || drag.current) return;
    const { left, top } = e.currentTarget.getBoundingClientRect();
    suppressClick.current = false;
    drag.current = {
      left,
      top,
      x: e.clientX,
      y: e.clientY,
      id: e.pointerId,
      moved: false
    };
    e.currentTarget.setPointerCapture(e.pointerId);
  };
  const move = (e: PointerEvent<HTMLButtonElement>) => {
    const d = drag.current;
    if (!d || d.id !== e.pointerId) return;
    const dx = e.clientX - d.x;
    const dy = e.clientY - d.y;
    if (!d.moved && Math.hypot(dx, dy) < 5) return;
    d.moved = true;
    setHover(false);
    setPoint(position(d.left + dx, d.top + dy));
  };
  const finish = (e: PointerEvent<HTMLButtonElement>) => {
    const d = drag.current;
    if (!d || d.id !== e.pointerId) return;
    drag.current = undefined;
    if (!d.moved) return;
    suppressClick.current = true;
    if (e.type === 'pointerup') {
      const pos = position(d.left + e.clientX - d.x, d.top + e.clientY - d.y);
      remember(pos.left + size / 2 < window.innerWidth / 2, pos.top);
    } else setPoint(position(d.left, d.top));
  };
  const onKeyDown = (e: KeyboardEvent<HTMLButtonElement>) => {
    if (!point || e.altKey || e.ctrlKey || e.metaKey) return;
    const left = point.left < window.innerWidth / 2;
    switch (e.key) {
      case 'Home':
        onSide(false);
        setAnchor(undefined);
        break;
      case 'ArrowLeft':
      case 'ArrowRight':
        remember(e.key === 'ArrowLeft', point.top);
        break;
      case 'ArrowUp':
      case 'ArrowDown':
        remember(
          left,
          position(point.left, point.top + (e.key === 'ArrowUp' ? -52 : 52)).top
        );
        break;
      default:
        return;
    }
    e.preventDefault();
  };

  return (
    <Tooltip
      placement={anchor?.left ? 'right' : 'left'}
      open={!open && hover}
      title={t(sending ? 'buddy.busy' : unread ? 'buddy.reply' : 'buddy.hint')}
    >
      <button
        type="button"
        ref={element}
        className={styles.launcher}
        hidden={open}
        style={point}
        aria-label={t('title')}
        aria-pressed={open}
        aria-expanded={open}
        aria-description={t('buddy.move')}
        onPointerDown={start}
        onPointerMove={move}
        onPointerUp={finish}
        onPointerCancel={finish}
        onLostPointerCapture={finish}
        onPointerEnter={(e) => {
          if (!drag.current && e.pointerType !== 'touch') setHover(true);
        }}
        onPointerLeave={() => setHover(false)}
        onFocus={(e) => {
          if (e.currentTarget.matches(':focus-visible')) setHover(true);
        }}
        onBlur={() => setHover(false)}
        onKeyDown={onKeyDown}
        onClick={(e) => {
          if (e.detail && suppressClick.current) {
            suppressClick.current = false;
            return;
          }
          setHover(false);
          onToggle();
        }}
      >
        <FlashMascot
          face={sending ? 'busy' : unread ? 'reply' : hover ? 'happy' : 'ready'}
        />
        {unread && (
          <span
            className={styles.unread}
            role="status"
            aria-label={t('buddy.reply')}
          />
        )}
      </button>
    </Tooltip>
  );
}
