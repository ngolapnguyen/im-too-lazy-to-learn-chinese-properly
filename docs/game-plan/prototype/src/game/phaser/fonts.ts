/** Font roles (verified glyph coverage, see ARCHITECTURE.md §Text):
 *  - HANZI: Noto Sans SC
 *  - PINYIN: IBM Plex Mono  (only one of the repo fonts with ǎ ǐ ǒ ǔ ǚ)
 *  - VI_PIXEL: VT323        (pixel look WITH Vietnamese diacritics; Pixelify lacks ạ ả ơ ư …)
 *  - VI_BODY: Be Vietnam Pro
 */
export const FONT = {
  HANZI: '"Noto Sans SC", sans-serif',
  PINYIN: '"IBM Plex Mono", monospace',
  VI_PIXEL: '"VT323", monospace',
  VI_BODY: '"Be Vietnam Pro", sans-serif',
} as const

/** Canvas text must not be created before the webfont is loaded, or it bakes the fallback. */
export async function loadGameFonts(hanziSample: string): Promise<void> {
  await Promise.all([
    document.fonts.load(`700 48px "Noto Sans SC"`, hanziSample),
    document.fonts.load(`500 24px "IBM Plex Mono"`, 'āáǎàēéěèīíǐìōóǒòūúǔùǖǘǚǜ'),
    document.fonts.load(`400 24px "VT323"`, 'Đợt Liên hoàn Sai thanh ạảấầẩẫậơư'),
    document.fonts.load(`600 18px "Be Vietnam Pro"`, 'Gõ pinyin số thanh ạảơư'),
  ])
}
