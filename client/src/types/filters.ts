type FilterType = "string" | "number" | "select";

export type FilterValue = string | string[];

export function getFilterCellValue(value: unknown): string {
  if (value == null) return "";
  if (typeof value === "object" && "name" in value) {
    return String(value.name ?? "");
  }
  return String(value);
}

export interface CellFilter {
  name: string;
  type: FilterType;
  variants?: [number, string][];
}
