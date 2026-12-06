import { getDatabase } from "@/db/database";

type CacheRow = { translated_text: string };

export async function getCachedTranslation(
  sourceText: string,
  targetLang: string,
): Promise<string | null> {
  const db = await getDatabase();
  const row = await db.getFirstAsync<CacheRow>(
    "SELECT translated_text FROM translation_cache WHERE source_text = ? AND target_lang = ?",
    [sourceText, targetLang],
  );
  return row ? row.translated_text : null;
}

export async function saveTranslation(
  sourceText: string,
  targetLang: string,
  translatedText: string,
): Promise<void> {
  const db = await getDatabase();
  await db.runAsync(
    `INSERT OR REPLACE INTO translation_cache (source_text, target_lang, translated_text, created_at)
     VALUES (?, ?, ?, ?)`,
    [sourceText, targetLang, translatedText, Date.now()],
  );
}
