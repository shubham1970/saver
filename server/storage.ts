import { type Entry, type InsertEntry } from "@shared/schema";
import { randomUUID } from "crypto";
import { unlink } from "fs/promises";

export interface IStorage {
  createEntry(entry: InsertEntry): Promise<Entry>;
  getEntry(id: string): Promise<Entry | undefined>;
  getAllEntries(): Promise<Entry[]>;
  deleteEntry(id: string): Promise<boolean>;
}

export class MemStorage implements IStorage {
  private entries: Map<string, Entry>;

  constructor() {
    this.entries = new Map();
  }

  async createEntry(insertEntry: InsertEntry): Promise<Entry> {
    const id = randomUUID();
    const entry: Entry = {
      id,
      type: insertEntry.type,
      title: insertEntry.title,
      content: insertEntry.content ?? null,
      fileName: insertEntry.fileName ?? null,
      fileSize: insertEntry.fileSize ?? null,
      fileType: insertEntry.fileType ?? null,
      filePath: insertEntry.filePath ?? null,
      createdAt: new Date(),
    };
    this.entries.set(id, entry);
    return entry;
  }

  async getEntry(id: string): Promise<Entry | undefined> {
    return this.entries.get(id);
  }

  async getAllEntries(): Promise<Entry[]> {
    return Array.from(this.entries.values()).sort(
      (a, b) => b.createdAt.getTime() - a.createdAt.getTime()
    );
  }

  async deleteEntry(id: string): Promise<boolean> {
    const entry = this.entries.get(id);
    if (!entry) {
      return false;
    }

    if (entry.filePath) {
      try {
        await unlink(entry.filePath);
      } catch (error) {
        console.error(`Failed to delete file ${entry.filePath}:`, error);
      }
    }

    return this.entries.delete(id);
  }
}

export const storage = new MemStorage();
