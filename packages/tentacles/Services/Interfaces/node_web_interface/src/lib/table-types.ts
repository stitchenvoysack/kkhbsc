// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
export type SortDirection = "asc" | "desc"

export type SortState<K extends string> = {
  key: K
  dir: SortDirection
}

export type ColumnFilters<K extends string> = Partial<Record<K, string>>
