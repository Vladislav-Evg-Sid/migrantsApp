import { useEffect, useState } from "react";
import {
  Button,
  Box,
  Chip,
  MenuItem,
  OutlinedInput,
  Select,
  FormControlLabel,
  Radio,
  RadioGroup,
  TableCell,
  TableRow,
  TextField,
} from "@mui/material";
import { FilterAlt, FilterAltOff } from "@mui/icons-material";

import type { ColumnTypes } from "../types/tables";
import type { FilterValue } from "../types/filters";
import { tableColumnHider } from "./utils/tableColumnHider";

interface FilterRowProps {
  filters: ColumnTypes[];
  hideIdCol: boolean;
  options: string[][];
  onFilter: (filters: FilterValue[]) => void;
}

export default function FilterRow({
  filters,
  hideIdCol,
  options,
  onFilter,
}: FilterRowProps) {
  const [values, setValues] = useState<FilterValue[]>(
    Array(filters.length).fill(""),
  );

  useEffect(() => {
    setValues(Array(filters.length).fill(""));
  }, [filters.length]);

  const setValue = (ind: number, value: FilterValue) => {
    if (typeof filters[ind] === "string") {
      if (filters[ind] === "number") {
        if (typeof value !== "string" || !/^-?\d*$/.test(value)) {
          return;
        }
      }
    }
    setValues((prev) => {
      const newValues = [...prev];
      newValues[ind] = value;
      return newValues;
    });
  };

  const handleClearFilters = () => {
    const emptyFilters = Array(filters.length).fill("");
    setValues(emptyFilters);
    onFilter(emptyFilters);
  };

  const handleKeyDown = (event: React.KeyboardEvent) => {
    if (
      event.defaultPrevented ||
      event.nativeEvent.isComposing ||
      (event.target instanceof HTMLElement &&
        event.target.getAttribute("aria-expanded") === "true")
    ) return;
    if (event.key === "Enter") {
      event.preventDefault();
      onFilter(values);
    }
  };

  return (
    <TableRow
      onKeyDown={handleKeyDown}
      sx={{
        "&:nth-of-type(even)": {
          backgroundColor: "#FAFBFC",
        },
      }}
    >
      {filters.map((filter, index) =>
        tableColumnHider(
          index,
          hideIdCol,
          <TableCell
            key={index}
            align="center"
            sx={{
              border: `1px solid #000000`,
              lineHeight: 1.4,
              verticalAlign: "top",
              whiteSpace: "normal",
              overflowWrap: "anywhere",
            }}
          >
            {filter === "boolean" ? (
              <RadioGroup
                value={values[index] ?? ""}
                onChange={(event) => setValue(index, event.target.value)}
                name={`filter-boolean-${index}`}
                sx={{ gap: 0 }}
              >
                <FormControlLabel
                  value=""
                  control={<Radio size="small" sx={{ py: 0.25 }} />}
                  label="Все"
                  sx={{ my: 0 }}
                />
                <FormControlLabel
                  value="true"
                  control={<Radio size="small" sx={{ py: 0.25 }} />}
                  label="Да"
                  sx={{ my: 0 }}
                />
                <FormControlLabel
                  value="false"
                  control={<Radio size="small" sx={{ py: 0.25 }} />}
                  label="Нет"
                  sx={{ my: 0 }}
                />
              </RadioGroup>
            ) : filter === "multiple-select" ? (
              <Select<string[]>
                multiple
                displayEmpty
                value={Array.isArray(values[index]) ? values[index] : []}
                onChange={(event) => {
                  const selected = event.target.value;
                  setValue(
                    index,
                    typeof selected === "string" ? selected.split(",") : selected,
                  );
                }}
                input={<OutlinedInput />}
                inputProps={{ "aria-label": "Выберите значения фильтра" }}
                renderValue={(selected) => (
                  selected.length === 0 ? (
                    <Box component="span" sx={{ color: "text.secondary" }}>
                      Все
                    </Box>
                  ) : (
                    <Box sx={{ display: "flex", flexWrap: "wrap", gap: 0.5 }}>
                      {selected.map((value) => (
                        <Chip
                          key={value}
                          label={value || "Не указано"}
                          size="small"
                          sx={{ maxWidth: "100%" }}
                        />
                      ))}
                    </Box>
                  )
                )}
                MenuProps={{
                  onKeyDown: (event) => event.stopPropagation(),
                  slotProps: {
                    paper: {
                      sx: { maxHeight: 48 * 4.5 + 8, maxWidth: "90vw" },
                    },
                  },
                }}
                sx={{ minHeight: 56, textAlign: "left" }}
                fullWidth
              >
                {(options[index] ?? []).map((option) => (
                  <MenuItem
                    key={option}
                    value={option}
                    sx={{
                      whiteSpace: "normal",
                      overflowWrap: "anywhere",
                      fontWeight: Array.isArray(values[index]) &&
                        values[index].includes(option) ? 600 : 400,
                    }}
                  >
                    {option || "Не указано"}
                  </MenuItem>
                ))}
                {!options[index]?.length && (
                  <MenuItem disabled>Нет вариантов</MenuItem>
                )}
              </Select>
            ) : (
              <TextField
                value={values[index] ?? ""}
                onChange={(event) => setValue(index, event.target.value)}
                inputMode={
                  typeof filter === "string" && filter === "number"
                    ? "numeric"
                    : "text"
                }
                fullWidth
              />
            )}
          </TableCell>,
        ),
      )}
      <TableCell
        key={`inserter-add`}
        align="center"
        sx={{
          border: `1px solid #000000`,
          fontWeight: 600,
          lineHeight: 1.35,
          textAlign: "center",
          verticalAlign: "middle",
          whiteSpace: "normal",
          overflowWrap: "anywhere",
        }}
      >
        <Button
          onClick={() => onFilter(values)}
          sx={{ minWidth: "48px", m: 0.5 }}
        >
          <FilterAlt />
        </Button>
        <Button onClick={handleClearFilters} sx={{ minWidth: "48px", m: 0.5 }}>
          <FilterAltOff />
        </Button>
      </TableCell>
    </TableRow>
  );
}
