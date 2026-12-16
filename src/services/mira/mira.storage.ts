import fs from "node:fs";
import path from "node:path";
import type { MiraConversationState } from "@/types/mira";

const DATA_DIR = path.join(process.cwd(), ".aureve-data");
const CONV_FILE = path.join(DATA_DIR, "mira-conversations.json");

let memoryStore: Record<string, MiraConversationState> = {};

function readStore(): Record<string, MiraConversationState> {
  try {
    if (!fs.existsSync(CONV_FILE)) return memoryStore;
    const raw = fs.readFileSync(CONV_FILE, "utf8");
    const parsed = JSON.parse(raw) as Record<string, MiraConversationState>;
    memoryStore = parsed;
    return parsed;
  } catch {
    return memoryStore;
  }
}

function writeStore(store: Record<string, MiraConversationState>): void {
  memoryStore = store;
  try {
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    }
    fs.writeFileSync(CONV_FILE, JSON.stringify(store, null, 2), "utf8");
  } catch {
    // Fallback to memory store if filesystem is read-only
  }
}

export const MiraStorageService = {
  get(conversationId: string): MiraConversationState | null {
    const store = readStore();
    return store[conversationId] ?? null;
  },

  save(state: MiraConversationState): void {
    const store = readStore();
    store[state.conversationId] = state;
    writeStore(store);
  },

  delete(conversationId: string): void {
    const store = readStore();
    delete store[conversationId];
    writeStore(store);
  },
};
