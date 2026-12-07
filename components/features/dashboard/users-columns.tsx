"use client"

import {
  columnFilteringFeature,
  createColumnHelper,
  createFilteredRowModel,
  createPaginatedRowModel,
  createSortedRowModel,
  filterFn_includesString,
  globalFilteringFeature,
  rowPaginationFeature,
  rowSortingFeature,
  sortFn_alphanumeric,
  tableFeatures,
} from "@tanstack/react-table"
import { ArrowUpDownIcon } from "lucide-react"

import type { User } from "@/components/features/dashboard/data"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { formatDate } from "@/lib/format"

// 테이블에서 사용할 기능만 등록합니다. (TanStack Table v9)
export const features = tableFeatures({
  columnFilteringFeature,
  globalFilteringFeature,
  rowSortingFeature,
  rowPaginationFeature,
  filteredRowModel: createFilteredRowModel(),
  sortedRowModel: createSortedRowModel(),
  paginatedRowModel: createPaginatedRowModel(),
  filterFns: { includesString: filterFn_includesString },
  sortFns: { alphanumeric: sortFn_alphanumeric },
})

const helper = createColumnHelper<typeof features, User>()

function SortableHeader({
  label,
  onClick,
}: {
  label: string
  onClick: () => void
}) {
  return (
    <Button variant="ghost" size="sm" className="-ml-2.5" onClick={onClick}>
      {label}
      <ArrowUpDownIcon data-icon="inline-end" />
    </Button>
  )
}

export const columns = helper.columns([
  helper.accessor("name", {
    sortFn: "alphanumeric",
    header: ({ column }) => (
      <SortableHeader
        label="이름"
        onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
      />
    ),
  }),
  helper.accessor("email", { header: "이메일", enableSorting: false }),
  helper.accessor("role", {
    header: "권한",
    enableSorting: false,
    enableGlobalFilter: false,
    cell: ({ getValue }) => <Badge variant="outline">{getValue()}</Badge>,
  }),
  helper.accessor("active", {
    header: "상태",
    enableSorting: false,
    enableGlobalFilter: false,
    cell: ({ getValue }) => (
      <Badge variant={getValue() ? "default" : "secondary"}>
        {getValue() ? "활성" : "비활성"}
      </Badge>
    ),
  }),
  helper.accessor("joinedAt", {
    sortFn: "alphanumeric",
    enableGlobalFilter: false,
    header: ({ column }) => (
      <SortableHeader
        label="가입일"
        onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
      />
    ),
    cell: ({ getValue }) => formatDate(getValue()),
  }),
])
