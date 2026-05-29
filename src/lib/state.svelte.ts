import { browser } from '$app/environment';
import type { Friend, Entry, Logs } from './types';

const LS_FRIENDS = 'porco.friends.v1';
const LS_LOGS    = 'porco.logs.v1';

export const FRIEND_COLORS = [
  '#FCD86A', '#EE6388', '#7EE0C5', '#FFB87A',
  '#C7B6FF', '#FF8DBE', '#9FE0FF', '#FFE08A',
];

const DEFAULT_FRIENDS: Friend[] = [
  { id: 'f_you',  name: 'You',    color: '#FCD86A' },
  { id: 'f_pal1', name: 'Pal',    color: '#EE6388' },
  { id: 'f_pal2', name: 'Bestie', color: '#7EE0C5' },
];

function load<T>(key: string, fallback: T): T {
  if (!browser) return fallback;
  try {
    const v = JSON.parse(localStorage.getItem(key) ?? 'null');
    return v == null ? fallback : v;
  } catch {
    return fallback;
  }
}

function save(key: string, value: unknown): void {
  if (!browser) return;
  try { localStorage.setItem(key, JSON.stringify(value)); } catch {}
}

class AppState {
  // ---- Persistent data ----
  friends = $state<Friend[]>(load(LS_FRIENDS, DEFAULT_FRIENDS));
  logs    = $state<Logs>(load(LS_LOGS, {}));

  // ---- UI state ----
  activeTab   = $state<'now' | 'season'>('now');
  editing     = $state<{ weekId: string; friendId: string } | null>(null);
  manageOpen  = $state(false);

  // ---- Appearance ----
  theme   = $state('indigo');
  density = $state('comfy');
  drips   = $state('on');

  // ---- Mutations ----
  setFriends(next: Friend[]): void {
    this.friends = next;
    save(LS_FRIENDS, next);
  }

  updateEntry(weekId: string, friendId: string, patch: Partial<Entry>): void {
    const weekLog = { ...(this.logs[weekId] ?? {}) };
    weekLog[friendId] = { ...(weekLog[friendId] ?? {}), ...patch, ts: Date.now() };
    this.logs = { ...this.logs, [weekId]: weekLog };
    save(LS_LOGS, this.logs);
  }

  deleteEntry(weekId: string, friendId: string): void {
    const weekLog = { ...(this.logs[weekId] ?? {}) };
    delete weekLog[friendId];
    const next = { ...this.logs };
    if (Object.keys(weekLog).length === 0) {
      delete next[weekId];
    } else {
      next[weekId] = weekLog;
    }
    this.logs = next;
    save(LS_LOGS, next);
  }

  resetLogs(): void {
    this.logs = {};
    save(LS_LOGS, {});
  }

  toggleEditing(weekId: string, friendId: string): void {
    const same = this.editing?.weekId === weekId && this.editing.friendId === friendId;
    this.editing = same ? null : { weekId, friendId };
  }
}

export const app = new AppState();
