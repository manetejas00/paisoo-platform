/**
 * DEMO-ONLY local client store.
 * This provides working UI flows (auth, watchlist, portfolio, subscription)
 * without a live backend. For production, wire to Supabase Auth/DB and Razorpay.
 */
export type User = {
  id: string;
  name: string;
  email: string;
  role: "user" | "admin" | "analyst";
  plan: "free" | "plus" | "pro" | "elite";
  createdAt: string;
};

export type WatchItem = { symbol: string; name: string; addedAt: string; note?: string };
export type Holding = { symbol: string; name: string; qty: number; avgPrice: number; note?: string };
export type Notification = { id: string; title: string; body: string; date: string; read: boolean; kind: "research" | "market" | "account" };

const KEYS = {
  user: "paisoo_user",
  watchlist: "paisoo_watchlist",
  portfolio: "paisoo_portfolio",
  notifications: "paisoo_notifications",
  subscribers: "paisoo_newsletter",
};

const isBrowser = () => typeof window !== "undefined";

export function getUser(): User | null {
  if (!isBrowser()) return null;
  const raw = localStorage.getItem(KEYS.user);
  return raw ? (JSON.parse(raw) as User) : null;
}
export function setUser(u: User | null) {
  if (!isBrowser()) return;
  if (u) localStorage.setItem(KEYS.user, JSON.stringify(u));
  else localStorage.removeItem(KEYS.user);
}
export function signUp(name: string, email: string, password: string, plan: User["plan"] = "free"): { ok: boolean; error?: string; user?: User } {
  // Demo auth: store a user record locally. Password is not stored/secured (demo only).
  if (!name.trim()) return { ok: false, error: "Name is required." };
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return { ok: false, error: "Enter a valid email." };
  if (password.length < 8) return { ok: false, error: "Password must be at least 8 characters." };
  // Public demo signup must never grant a privileged role based on user-controlled input.
  const user: User = { id: "usr_demo_" + Math.random().toString(36).slice(2, 9), name: name.trim(), email: email.toLowerCase(), role: "user", plan, createdAt: new Date().toISOString() };
  const users = getUsers();
  if (users.find((x) => x.email === user.email)) return { ok: false, error: "An account with this email already exists (demo store)." };
  users.push(user);
  localStorage.setItem("paisoo_users", JSON.stringify(users));
  setUser(user);
  seedNotifications();
  return { ok: true, user };
}
export function signIn(email: string, password: string): { ok: boolean; error?: string; user?: User } {
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return { ok: false, error: "Enter a valid email." };
  if (password.length < 8) return { ok: false, error: "Password must be at least 8 characters." };
  const users = getUsers();
  const found = users.find((u) => u.email === email.toLowerCase());
  if (!found) return { ok: false, error: "No demo account found for this email. Create an account first." };
  setUser(found);
  return { ok: true, user: found };
}
export function signOut() { setUser(null); }
export function getUsers(): User[] {
  if (!isBrowser()) return [];
  const raw = localStorage.getItem("paisoo_users");
  return raw ? (JSON.parse(raw) as User[]) : [];
}
export function updateUser(patch: Partial<User>) {
  const u = getUser();
  if (!u) return null;
  const next = { ...u, ...patch };
  setUser(next);
  const users = getUsers().map((x) => (x.id === next.id ? next : x));
  localStorage.setItem("paisoo_users", JSON.stringify(users));
  return next;
}

export function getWatchlist(): WatchItem[] {
  if (!isBrowser()) return [];
  const raw = localStorage.getItem(KEYS.watchlist);
  return raw ? JSON.parse(raw) : [];
}
export function setWatchlist(items: WatchItem[]) {
  if (!isBrowser()) return;
  localStorage.setItem(KEYS.watchlist, JSON.stringify(items));
}
export function getPortfolio(): Holding[] {
  if (!isBrowser()) return [];
  const raw = localStorage.getItem(KEYS.portfolio);
  return raw ? JSON.parse(raw) : [];
}
export function setPortfolio(items: Holding[]) {
  if (!isBrowser()) return;
  localStorage.setItem(KEYS.portfolio, JSON.stringify(items));
}

export function getNotifications(): Notification[] {
  if (!isBrowser()) return [];
  const raw = localStorage.getItem(KEYS.notifications);
  return raw ? JSON.parse(raw) : [];
}
export function setNotifications(items: Notification[]) {
  if (!isBrowser()) return;
  localStorage.setItem(KEYS.notifications, JSON.stringify(items));
}
export function seedNotifications() {
  if (!isBrowser()) return;
  if (localStorage.getItem(KEYS.notifications)) return;
  const seed: Notification[] = [
    { id: "n1", title: "Welcome to Paisoo", body: "Your account is set up. Explore research, tools, and your dashboard. (Demo notification)", date: new Date().toISOString(), read: false, kind: "account" },
    { id: "n2", title: "New research note published", body: "Weekly Market Structure Note: Reading Breadth Without Noise is now available.", date: new Date().toISOString(), read: false, kind: "research" },
    { id: "n3", title: "Market context (demo)", body: "Sample alert: Index volatility eased in demo data. Always verify with licensed live data before acting.", date: new Date().toISOString(), read: true, kind: "market" },
  ];
  localStorage.setItem(KEYS.notifications, JSON.stringify(seed));
}

export function getPlanLabel(plan: User["plan"]) {
  return ({ free: "Free", plus: "Plus", pro: "Pro", elite: "Elite" } as const)[plan];
}
