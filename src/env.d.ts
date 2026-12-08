declare namespace App {
  interface Locals {
    user: import('./lib/server/auth').User | null;
    /** Chuyên mục của bài tin đang xem (để menu tô đậm đúng mục) */
    newsCategory?: string;
  }
}
