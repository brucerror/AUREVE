import fs from "node:fs";
import path from "node:path";
import type { CartItem, SavedGiftDraft } from "@/types/builder";

const DATA_DIR = path.join(process.cwd(), ".aureve-data");
const DRAFTS_FILE = path.join(DATA_DIR, "drafts.json");
const CART_FILE = path.join(DATA_DIR, "cart.json");

let memoryDrafts: SavedGiftDraft[] = [];
let memoryCart: CartItem[] = [];

function ensureDataDir(): boolean {
  try {
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    }
    return true;
  } catch {
    return false;
  }
}

function readJson<T>(filePath: string, fallback: T): T {
  try {
    if (!fs.existsSync(filePath)) return fallback;
    const raw = fs.readFileSync(filePath, "utf8");
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function writeJson<T>(filePath: string, data: T): boolean {
  try {
    if (!ensureDataDir()) return false;
    fs.writeFileSync(filePath, JSON.stringify(data, null, 2), "utf8");
    return true;
  } catch {
    return false;
  }
}

export const BuilderStorageService = {
  listDrafts(): SavedGiftDraft[] {
    const drafts = readJson<SavedGiftDraft[]>(DRAFTS_FILE, memoryDrafts);
    memoryDrafts = drafts;
    return drafts;
  },

  saveDraft(draft: SavedGiftDraft): SavedGiftDraft[] {
    const current = this.listDrafts().filter((d) => d.id !== draft.id);
    const updated = [draft, ...current].slice(0, 20);
    memoryDrafts = updated;
    writeJson(DRAFTS_FILE, updated);
    return updated;
  },

  deleteDraft(id: string): SavedGiftDraft[] {
    const updated = this.listDrafts().filter((d) => d.id !== id);
    memoryDrafts = updated;
    writeJson(DRAFTS_FILE, updated);
    return updated;
  },

  listCart(): CartItem[] {
    const items = readJson<CartItem[]>(CART_FILE, memoryCart);
    memoryCart = items;
    return items;
  },

  addCartItem(item: CartItem): CartItem[] {
    const current = this.listCart();
    const updated = [item, ...current];
    memoryCart = updated;
    writeJson(CART_FILE, updated);
    return updated;
  },

  removeCartItem(id: string): CartItem[] {
    const updated = this.listCart().filter((item) => item.id !== id);
    memoryCart = updated;
    writeJson(CART_FILE, updated);
    return updated;
  },

  clearCart(): CartItem[] {
    memoryCart = [];
    writeJson(CART_FILE, []);
    return [];
  },
};
