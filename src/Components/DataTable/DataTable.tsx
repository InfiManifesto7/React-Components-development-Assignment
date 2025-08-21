import React, { useState } from "react";

export interface Column<T> {
  key: string;
  title: string;
  dataIndex: keyof T;
  sortable?: boolean;
}

export interface DataTableProps<T> {
  data: T[];
  columns: Column<T>[];
  loading?: boolean;
  selectable?: boolean;
  onRowSelect?: (selectedRows: T[]) => void;
}

export function DataTable<T>({
  data,
  columns,
  loading = false,
  selectable = false,
  onRowSelect,
}: DataTableProps<T>) {
  const [sortConfig, setSortConfig] = useState<{
    key: keyof T | null;
    direction: "asc" | "desc";
  }>({ key: null, direction: "asc" });

  const [selectedRows, setSelectedRows] = useState<Set<number>>(new Set());

  // Sorting logic
  const sortedData = React.useMemo(() => {
    if (!sortConfig.key) return data;
    return [...data].sort((a, b) => {
      const valA = a[sortConfig.key!];
      const valB = b[sortConfig.key!];
      if (valA < valB) return sortConfig.direction === "asc" ? -1 : 1;
      if (valA > valB) return sortConfig.direction === "asc" ? 1 : -1;
      return 0;
    });
  }, [data, sortConfig]);

  const toggleSort = (key: keyof T) => {
    setSortConfig((prev) =>
      prev.key === key
        ? { key, direction: prev.direction === "asc" ? "desc" : "asc" }
        : { key, direction: "asc" }
    );
  };

  // Row selection
  const toggleRow = (index: number) => {
    const newSelection = new Set(selectedRows);
    if (newSelection.has(index)) {
      newSelection.delete(index);
    } else {
      newSelection.add(index);
    }
    setSelectedRows(newSelection);
    if (onRowSelect) {
      onRowSelect([...newSelection].map((i) => sortedData[i]));
    }
  };

  return (
    <div className="overflow-x-auto border rounded-md shadow-sm">
      {loading ? (
        <div className="flex justify-center items-center p-6">
          <div className="animate-spin h-6 w-6 border-2 border-blue-500 border-t-transparent rounded-full"></div>
        </div>
      ) : sortedData.length === 0 ? (
        <div className="p-6 text-center text-gray-500">No data available</div>
      ) : (
        <table className="min-w-full text-left text-sm">
          <thead className="bg-gray-100">
            <tr>
              {selectable && <th className="px-4 py-2">Select</th>}
              {columns.map((col) => (
                <th
                  key={col.key}
                  className={`px-4 py-2 cursor-${
                    col.sortable ? "pointer" : "default"
                  }`}
                  onClick={() => col.sortable && toggleSort(col.dataIndex)}
                >
                  {col.title}
                  {sortConfig.key === col.dataIndex && (
                    <span>
                      {sortConfig.direction === "asc" ? " 🔼" : " 🔽"}
                    </span>
                  )}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {sortedData.map((row, rowIndex) => (
              <tr
                key={rowIndex}
                className={`border-t hover:bg-gray-50 ${
                  selectedRows.has(rowIndex) ? "bg-blue-50" : ""
                }`}
              >
                {selectable && (
                  <td className="px-4 py-2">
                    <input
                      type="checkbox"
                      checked={selectedRows.has(rowIndex)}
                      onChange={() => toggleRow(rowIndex)}
                    />
                  </td>
                )}
                {columns.map((col) => (
                  <td key={col.key} className="px-4 py-2">
                    {String(row[col.dataIndex])}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
