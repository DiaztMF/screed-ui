import { useState } from "react"
import {
  type ColumnDef,
  type SortingState,
  flexRender,
  getCoreRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  useReactTable,
} from "@tanstack/react-table"
import { ArrowUpDown, ChevronLeft, ChevronRight, Search } from "lucide-react"

import { cn } from "@/registry/lib/utils"
import { Badge } from "@/registry/ui/badge"
import { Button } from "@/registry/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/registry/ui/card"
import { Input } from "@/registry/ui/input"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/registry/ui/table"

export interface MemberRecord {
  id: string
  name: string
  email: string
  role: string
  status: "Active" | "Invited" | "Paused"
  monthlySpend: number
}

export const defaultMembers: MemberRecord[] = [
  { id: "m1", name: "Arif Nugroho", email: "arif@nugroho.dev", role: "Owner", status: "Active", monthlySpend: 149 },
  { id: "m2", name: "Sinta Maharani", email: "sinta@studio.id", role: "Designer", status: "Active", monthlySpend: 79 },
  { id: "m3", name: "Dimas Saputra", email: "dimas@karya.co", role: "Engineer", status: "Active", monthlySpend: 79 },
  { id: "m4", name: "Laras Putri", email: "laras@putri.io", role: "Analyst", status: "Invited", monthlySpend: 0 },
  { id: "m5", name: "Fajar Hidayat", email: "fajar@hidayat.dev", role: "Engineer", status: "Paused", monthlySpend: 29 },
  { id: "m6", name: "Citra Dewi", email: "citra@dewi.org", role: "Product", status: "Active", monthlySpend: 79 },
  { id: "m7", name: "Hendra Gunawan", email: "hendra@labs.id", role: "Engineer", status: "Active", monthlySpend: 49 },
]

export const defaultMemberColumns: ColumnDef<MemberRecord>[] = [
  {
    accessorKey: "name",
    header: ({ column }) => (
      <button
        type="button"
        onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
        className="inline-flex items-center gap-1 hover:text-foreground"
      >
        Name
        <ArrowUpDown className="size-3.5" />
      </button>
    ),
    cell: ({ row }) => (
      <div>
        <p className="font-medium text-foreground">{row.original.name}</p>
        <p className="text-xs text-muted-foreground">{row.original.email}</p>
      </div>
    ),
  },
  {
    accessorKey: "role",
    header: "Role",
  },
  {
    accessorKey: "status",
    header: "Status",
    cell: ({ row }) => {
      const status = row.original.status
      const variant =
        status === "Active"
          ? "default"
          : status === "Invited"
            ? "secondary"
            : "outline"
      return <Badge variant={variant}>{status}</Badge>
    },
  },
  {
    accessorKey: "monthlySpend",
    header: ({ column }) => (
      <div className="text-right">
        <button
          type="button"
          onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
          className="inline-flex items-center gap-1 hover:text-foreground"
        >
          Spend
          <ArrowUpDown className="size-3.5" />
        </button>
      </div>
    ),
    cell: ({ row }) => (
      <div className="text-right font-mono tabular-nums">
        ${row.original.monthlySpend.toFixed(2)}
      </div>
    ),
  },
]

export interface DataTableProps<TData> {
  title?: string
  description?: string
  searchPlaceholder?: string
  pageSize?: number
  data: TData[]
  columns: ColumnDef<TData>[]
  className?: string
}

export function DataTable<TData>({
  title = "Workspace Members",
  description = "Sortable, searchable table built on @tanstack/react-table.",
  searchPlaceholder = "Filter rows...",
  pageSize = 5,
  data,
  columns,
  className,
}: DataTableProps<TData>) {
  const [sorting, setSorting] = useState<SortingState>([])
  const [globalFilter, setGlobalFilter] = useState("")

  const table = useReactTable({
    data,
    columns,
    state: { sorting, globalFilter },
    onSortingChange: setSorting,
    onGlobalFilterChange: setGlobalFilter,
    initialState: { pagination: { pageSize } },
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
  })

  return (
    <Card className={cn("border bg-card", className)}>
      <CardHeader className="gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <CardTitle>{title}</CardTitle>
          <CardDescription>{description}</CardDescription>
        </div>

        <div className="relative w-full sm:w-64">
          <Search className="pointer-events-none absolute top-1/2 left-3 size-3.5 -translate-y-1/2 text-muted-foreground" />
          <Input
            value={globalFilter}
            onChange={(e) => setGlobalFilter(e.target.value)}
            placeholder={searchPlaceholder}
            className="pl-8"
            aria-label={searchPlaceholder}
          />
        </div>
      </CardHeader>

      <CardContent className="space-y-4">
        <div className="overflow-hidden rounded-md border">
          <Table>
            <TableHeader>
              {table.getHeaderGroups().map((headerGroup) => (
                <TableRow key={headerGroup.id}>
                  {headerGroup.headers.map((header) => (
                    <TableHead key={header.id}>
                      {header.isPlaceholder
                        ? null
                        : flexRender(
                            header.column.columnDef.header,
                            header.getContext()
                          )}
                    </TableHead>
                  ))}
                </TableRow>
              ))}
            </TableHeader>
            <TableBody>
              {table.getRowModel().rows.length > 0 ? (
                table.getRowModel().rows.map((row) => (
                  <TableRow key={row.id}>
                    {row.getVisibleCells().map((cell) => (
                      <TableCell key={cell.id}>
                        {flexRender(
                          cell.column.columnDef.cell,
                          cell.getContext()
                        )}
                      </TableCell>
                    ))}
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell
                    colSpan={columns.length}
                    className="h-24 text-center text-muted-foreground"
                  >
                    No matching results.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </div>

        <div className="flex items-center justify-between gap-2 text-xs text-muted-foreground">
          <span className="font-mono tabular-nums">
            Page {table.getState().pagination.pageIndex + 1} of{" "}
            {Math.max(1, table.getPageCount())} ·{" "}
            {table.getFilteredRowModel().rows.length} rows
          </span>

          <div className="flex items-center gap-1.5">
            <Button
              variant="outline"
              size="sm"
              onClick={() => table.previousPage()}
              disabled={!table.getCanPreviousPage()}
            >
              <ChevronLeft className="size-3.5" />
              Prev
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => table.nextPage()}
              disabled={!table.getCanNextPage()}
            >
              Next
              <ChevronRight className="size-3.5" />
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
