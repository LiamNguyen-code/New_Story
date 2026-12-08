// Xử lý tiêu đề viết HOA TOÀN BỘ (trông như giật tít, Google / AdSense đánh giá thấp).
// Dùng chung cho site (hiển thị) và server (chặn khi lưu); không import gì từ database.

/** Tiêu đề có phần lớn chữ cái viết hoa (bỏ qua tiêu đề quá ngắn) */
export function isShouting(title: string) {
  const letters = title.match(/\p{L}/gu) ?? [];
  if (letters.length < 12) return false;
  const upper = letters.filter((c) => c !== c.toLowerCase()).length;
  return upper / letters.length > 0.7;
}

// Từ viết tắt giữ nguyên chữ hoa
const ACRONYMS = new Set(
  'TV DJ MC USA UK LA NYC NBA NFL FBI CEO AI BET MTV VMA VMAS BBC CNN ABC NBC CBS HBO MSNBC R&B EDM BTS EP LP II III IV OK DIY'.split(' '),
);
// Từ nối viết thường khi không đứng đầu câu / sau dấu ":" "—"
const SMALL = new Set('a an and as at but by for from in nor of on or per the to vs via with'.split(' '));

const capitalize = (w: string) => w.replace(/\p{L}/u, (c) => c.toUpperCase());

/** "BEYONCÉ SHOCKS THE WORLD: I'M BACK" → "Beyoncé Shocks the World: I'm Back". Tiêu đề bình thường giữ nguyên. */
export function tidyTitle(title: string) {
  if (!isShouting(title)) return title;
  let start = true;
  return title
    .split(/(\s+)/)
    .map((token) => {
      if (/^\s+$/.test(token) || token === '') return token;
      const core = token.replace(/^[^\p{L}\p{N}&]+|[^\p{L}\p{N}&]+$/gu, '');
      let out: string;
      if (ACRONYMS.has(core.toUpperCase()) && core === core.toUpperCase()) out = token;
      else {
        const lower = token.toLowerCase();
        out = !start && SMALL.has(core.toLowerCase()) ? lower : lower.split('-').map(capitalize).join('-');
      }
      // Sau dấu ":", "—", "!", "?" coi như đầu câu mới
      start = /[:—–!?.]["”’']?$/.test(token) || /^[—–-]$/.test(token);
      return out;
    })
    .join('');
}
