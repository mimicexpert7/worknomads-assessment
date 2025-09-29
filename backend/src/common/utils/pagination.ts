export interface PageMeta {
  page: number;
  limit: number;
  total: number;
}
export const pageMeta = (
  page: number,
  limit: number,
  total: number,
): PageMeta => ({ page, limit, total });
