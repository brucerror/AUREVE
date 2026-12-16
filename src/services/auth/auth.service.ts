import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import type { AuthSession, CustomerProfile, SavedAddress } from "@/types/auth";

export const AUREVE_SESSION_COOKIE = "aureve_session";

const DATA_DIR = path.join(process.cwd(), ".aureve-data");
const AUTH_FILE = path.join(DATA_DIR, "auth.json");

interface StoredUser extends CustomerProfile {
  passwordHash?: string;
  passwordSalt?: string;
}

interface AuthStoreData {
  users: StoredUser[];
  sessions: AuthSession[];
  addresses: SavedAddress[];
}

let memoryAuth: AuthStoreData = {
  users: [],
  sessions: [],
  addresses: [],
};

function readAuthStore(): AuthStoreData {
  try {
    if (!fs.existsSync(AUTH_FILE)) return memoryAuth;
    const raw = fs.readFileSync(AUTH_FILE, "utf8");
    const parsed = JSON.parse(raw) as AuthStoreData;
    memoryAuth = parsed;
    return parsed;
  } catch {
    return memoryAuth;
  }
}

function writeAuthStore(data: AuthStoreData): void {
  memoryAuth = data;
  try {
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    }
    fs.writeFileSync(AUTH_FILE, JSON.stringify(data, null, 2), "utf8");
  } catch {
    // Fallback to memory store
  }
}

function computeInitials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "AU";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

function hashPassword(password: string, salt: string): string {
  return crypto.scryptSync(password, salt, 64).toString("hex");
}

function sanitizeUser(user: StoredUser): CustomerProfile {
  return {
    id: user.id,
    name: user.name,
    email: user.email,
    phone: user.phone,
    dateOfBirth: user.dateOfBirth,
    gender: user.gender,
    defaultGiftSignOff: user.defaultGiftSignOff,
    newsletterOptIn: user.newsletterOptIn,
    provider: user.provider,
    avatarInitials: user.avatarInitials,
    createdAt: user.createdAt,
  };
}

function createSession(store: AuthStoreData, userId: string): AuthSession {
  const session: AuthSession = {
    token: `sess-${crypto.randomBytes(24).toString("hex")}`,
    userId,
    createdAt: new Date().toISOString(),
  };
  store.sessions = [session, ...store.sessions].slice(0, 50);
  return session;
}

export const AuthService = {
  signInWithGoogleDemo(): { user: CustomerProfile; session: AuthSession; addresses: SavedAddress[] } {
    const store = readAuthStore();
    const demoEmail = "aina.nurul@gmail.com";
    let user = store.users.find((u) => u.email.toLowerCase() === demoEmail);

    if (!user) {
      user = {
        id: "user-google-aina",
        name: "Aina Nurul",
        email: demoEmail,
        phone: "+6012-345 6789",
        provider: "google_demo",
        avatarInitials: "AN",
        createdAt: new Date().toISOString(),
      };
      store.users.push(user);

      store.addresses.push({
        id: "addr-kl-default",
        userId: user.id,
        label: "Home · Bangsar South",
        recipientName: "Aina Nurul",
        phone: "+6012-345 6789",
        line1: "Unit 18-04, Residensi Kerinchi, Jalan Kerinchi",
        line2: "Bangsar South",
        city: "Kuala Lumpur",
        state: "WP Kuala Lumpur",
        postcode: "59200",
        isDefault: true,
      });
    }

    const session = createSession(store, user.id);
    writeAuthStore(store);

    return {
      user: sanitizeUser(user),
      session,
      addresses: store.addresses.filter((a) => a.userId === user!.id),
    };
  },

  registerWithEmail(input: {
    name: string;
    email: string;
    password: string;
    phone?: string;
  }): { user?: CustomerProfile; session?: AuthSession; error?: string } {
    const store = readAuthStore();
    const normalizedEmail = input.email.trim().toLowerCase();
    if (store.users.some((u) => u.email.toLowerCase() === normalizedEmail)) {
      return { error: "An account with this email already exists." };
    }

    const salt = crypto.randomBytes(16).toString("hex");
    const user: StoredUser = {
      id: `user-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      name: input.name.trim(),
      email: normalizedEmail,
      phone: input.phone?.trim(),
      provider: "email",
      avatarInitials: computeInitials(input.name),
      passwordSalt: salt,
      passwordHash: hashPassword(input.password, salt),
      createdAt: new Date().toISOString(),
    };
    store.users.push(user);
    const session = createSession(store, user.id);
    writeAuthStore(store);

    return { user: sanitizeUser(user), session };
  },

  loginWithEmail(input: {
    email: string;
    password: string;
  }): { user?: CustomerProfile; session?: AuthSession; addresses?: SavedAddress[]; error?: string } {
    const store = readAuthStore();
    const normalizedEmail = input.email.trim().toLowerCase();
    const user = store.users.find((u) => u.email.toLowerCase() === normalizedEmail);

    if (!user || !user.passwordHash || !user.passwordSalt) {
      return { error: "Invalid email or password." };
    }

    const computed = hashPassword(input.password, user.passwordSalt);
    if (computed !== user.passwordHash) {
      return { error: "Invalid email or password." };
    }

    const session = createSession(store, user.id);
    writeAuthStore(store);

    return {
      user: sanitizeUser(user),
      session,
      addresses: store.addresses.filter((a) => a.userId === user.id),
    };
  },

  getSessionByToken(token?: string): {
    user: CustomerProfile | null;
    addresses: SavedAddress[];
  } {
    if (!token) return { user: null, addresses: [] };
    const store = readAuthStore();
    const session = store.sessions.find((s) => s.token === token);
    if (!session) return { user: null, addresses: [] };
    const user = store.users.find((u) => u.id === session.userId);
    if (!user) return { user: null, addresses: [] };
    return {
      user: sanitizeUser(user),
      addresses: store.addresses.filter((a) => a.userId === user.id),
    };
  },

  logoutSession(token?: string): void {
    if (!token) return;
    const store = readAuthStore();
    store.sessions = store.sessions.filter((s) => s.token !== token);
    writeAuthStore(store);
  },

  addAddress(
    userId: string,
    input: Omit<SavedAddress, "id" | "userId">
  ): SavedAddress[] {
    const store = readAuthStore();
    if (input.isDefault) {
      store.addresses = store.addresses.map((a) =>
        a.userId === userId ? { ...a, isDefault: false } : a
      );
    }
    const addr: SavedAddress = {
      ...input,
      id: `addr-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      userId,
    };
    store.addresses = [addr, ...store.addresses];
    writeAuthStore(store);
    return store.addresses.filter((a) => a.userId === userId);
  },

  deleteAddress(userId: string, addressId: string): SavedAddress[] {
    const store = readAuthStore();
    store.addresses = store.addresses.filter(
      (a) => !(a.userId === userId && a.id === addressId)
    );
    writeAuthStore(store);
    return store.addresses.filter((a) => a.userId === userId);
  },

  updateAddress(
    userId: string,
    addressId: string,
    input: Partial<Omit<SavedAddress, "id" | "userId">>
  ): SavedAddress[] {
    const store = readAuthStore();
    if (input.isDefault) {
      store.addresses = store.addresses.map((a) =>
        a.userId === userId ? { ...a, isDefault: false } : a
      );
    }
    store.addresses = store.addresses.map((a) =>
      a.userId === userId && a.id === addressId ? { ...a, ...input } : a
    );
    writeAuthStore(store);
    return store.addresses.filter((a) => a.userId === userId);
  },

  updateProfile(
    userId: string,
    input: {
      name: string;
      email: string;
      phone?: string;
      dateOfBirth?: string;
      gender?: "female" | "male" | "prefer_not_to_say";
      defaultGiftSignOff?: string;
      newsletterOptIn?: boolean;
    }
  ): { user?: CustomerProfile; error?: string } {
    const store = readAuthStore();
    const target = store.users.find((u) => u.id === userId);
    if (!target) {
      return { error: "Account not found." };
    }

    const normalizedEmail = input.email.trim().toLowerCase();
    const conflict = store.users.find(
      (u) => u.id !== userId && u.email.toLowerCase() === normalizedEmail
    );
    if (conflict) {
      return { error: "That email address is already registered to another account." };
    }

    target.name = input.name.trim();
    target.email = normalizedEmail;
    target.phone = input.phone?.trim() || undefined;
    target.dateOfBirth = input.dateOfBirth?.trim() || undefined;
    target.gender = input.gender;
    target.defaultGiftSignOff = input.defaultGiftSignOff?.trim() || undefined;
    target.newsletterOptIn = input.newsletterOptIn;
    target.avatarInitials = computeInitials(target.name);

    writeAuthStore(store);
    return { user: sanitizeUser(target) };
  },
};
