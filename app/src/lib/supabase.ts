import * as SecureStore from 'expo-secure-store';
import { Platform } from 'react-native';
import { createClient } from '@supabase/supabase-js';

// expo-secure-store is native-only. On web fall back to localStorage.
const isNative = Platform.OS !== 'web';

// Supabase tokens can exceed SecureStore's 2048-byte limit;
// split across multiple entries.
const CHUNK_SIZE = 2000;

class LargeSecureStore {
  async getItem(key: string): Promise<string | null> {
    if (!isNative) {
      try { return typeof localStorage !== 'undefined' ? localStorage.getItem(key) : null; } catch { return null; }
    }
    const countStr = await SecureStore.getItemAsync(`${key}.n`);
    if (!countStr) return null;
    const count = parseInt(countStr, 10);
    const parts: string[] = [];
    for (let i = 0; i < count; i++) {
      const chunk = await SecureStore.getItemAsync(`${key}.${i}`);
      if (chunk == null) return null;
      parts.push(chunk);
    }
    return parts.join('');
  }

  async setItem(key: string, value: string): Promise<void> {
    if (!isNative) {
      try { if (typeof localStorage !== 'undefined') localStorage.setItem(key, value); } catch { /* ignore */ }
      return;
    }
    const chunks: string[] = [];
    for (let i = 0; i < value.length; i += CHUNK_SIZE) {
      chunks.push(value.slice(i, i + CHUNK_SIZE));
    }
    await SecureStore.setItemAsync(`${key}.n`, String(chunks.length));
    await Promise.all(
      chunks.map((chunk, i) => SecureStore.setItemAsync(`${key}.${i}`, chunk))
    );
  }

  async removeItem(key: string): Promise<void> {
    if (!isNative) {
      try { if (typeof localStorage !== 'undefined') localStorage.removeItem(key); } catch { /* ignore */ }
      return;
    }
    const countStr = await SecureStore.getItemAsync(`${key}.n`);
    if (!countStr) return;
    const count = parseInt(countStr, 10);
    await Promise.all([
      SecureStore.deleteItemAsync(`${key}.n`),
      ...Array.from({ length: count }, (_, i) =>
        SecureStore.deleteItemAsync(`${key}.${i}`)
      ),
    ]);
  }
}

const supabaseUrl = process.env.EXPO_PUBLIC_SUPABASE_URL!;
const supabaseAnonKey = process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY!;

export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  auth: {
    storage: new LargeSecureStore(),
    autoRefreshToken: true,
    persistSession: true,
    detectSessionInUrl: false,
  },
});
