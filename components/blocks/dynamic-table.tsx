"use client";

import { useState, useEffect } from "react";
import {
  useReactTable,
  getCoreRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  getFilteredRowModel,
  ColumnDef,
  flexRender,
} from "@tanstack/react-table";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import { Eye, Edit, Trash2, Plus, Search } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useUserStore } from "@/app/stores/usuarioStore";

interface Column {
  // name: string | null;
  value: string;
  label: string;
  type: "text" | "number" | "date" | "boolean" | null;
}

interface ValidColumn {
  value: string;
  label: string;
  type: "text" | "number" | "date" | "boolean";
}

interface ValidFeatures {
  feature: string,
  roles: string[]

}

interface DynamicTableProps {
  title: string | null;
  columns: Column[] | null;
  features: ValidFeatures[] | null;
  _key: string; // Para identificar la tabla
}

interface TableRow {
  _id: string;
  data: Record<string, any>;
}

export default function DynamicTable({ title, columns, features, _key }: DynamicTableProps) {
  const [rows, setRows] = useState<TableRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [dialogMode, setDialogMode] = useState<'create' | 'edit' | 'view' | null>(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [currentRow, setCurrentRow] = useState<TableRow | null>(null);
  const [formData, setFormData] = useState<Record<string, any>>({});
  const [globalFilter, setGlobalFilter] = useState("");

  const role = useUserStore((state) => state.role);
  const tableId = _key; // Usar _key como ID único de la tabla

  // Filter valid columns
  const validColumns: ValidColumn[] = 
  (columns?.filter(col => col.label && col.value && col.type) as ValidColumn[]) || [];


  // Fetch rows
  const fetchRows = async () => {
    try {
      const response = await fetch(`/api/table-rows?tableId=${tableId}`);
      if (response.ok) {
        const data = await response.json();
        setRows(data);
      }
    } catch (error) {
      console.error("Error fetching rows:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRows();
  }, [tableId]);

  const isFeatureAllowed = (featureName: string) => {
    const feature = features?.find(f => f.feature === featureName);
    if (!feature) return false;
    return role && feature.roles.includes(role);
  };

  // Create columns for TanStack Table
  const tableColumns: ColumnDef<TableRow>[] = validColumns.map((col) => ({
    accessorKey: `data.${col.value}`,
    header: col.label,
    cell: ({ getValue }) => {
      const value = getValue();
      if (col.type === "date" && value) {
        return new Date(value as string).toLocaleDateString();
      }
      if (col.type === "boolean") {
        return value ? "Activo" : "Inactivo";
      }
      return value || "";
    },
  }));
  console.log(tableColumns)

  // Add actions column
  tableColumns.push({
    id: "actions",
    header: "Acciones",
    cell: ({ row }) => (
      <div className="flex gap-2">
        {isFeatureAllowed('view') && (
          <Button
            variant="outline"
            size="sm"
            onClick={() => {
              setCurrentRow(row.original);
              setDialogMode('view');
              setIsDialogOpen(true);
            }}
          >
            <Eye className="w-4 h-4" />
          </Button>
        )}
        {isFeatureAllowed('edit') && (
          <Button
            variant="outline"
            size="sm"
            onClick={() => {
              setCurrentRow(row.original);
              setFormData(row.original.data);
              setDialogMode('edit');
              setIsDialogOpen(true);
            }}
          >
            <Edit className="w-4 h-4" />
          </Button>
        )}
        {isFeatureAllowed('delete') && (
          <Button
            variant="destructive"
            size="sm"
            onClick={() => handleDelete(row.original._id)}
          >
            <Trash2 className="w-4 h-4" />
          </Button>
        )}
      </div>
    ),
  });

  const table = useReactTable({
    data: rows,
    columns: tableColumns,
    getCoreRowModel: getCoreRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    globalFilterFn: "includesString",
    onGlobalFilterChange: setGlobalFilter,
    state: {
      globalFilter,
    },
  });

  const handleCreate = async () => {
    console.log(formData)
    // console.log(formData.Nombre)
    console.log(tableId)
    try {
      const response = await fetch("/api/table-rows", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ tableId, data: formData }),
      });
      if (response.ok) {
        toast.success("Fila creada exitosamente");
        setIsDialogOpen(false);
        setFormData({});
        fetchRows();
      } else {
        toast.error("Error al crear fila");
      }
    } catch (error) {
      toast.error("Error al crear fila");
    }
  };

  const handleEdit = async () => {
    if (!currentRow) return;
    console.log(currentRow._id)
    try {
      const response = await fetch(`/api/table-rows/${currentRow._id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ data: formData }),
      });
      if (response.ok) {
        toast.success("Fila actualizada exitosamente");
        setIsDialogOpen(false);
        setFormData({});
        setCurrentRow(null);
        fetchRows();
      } else {
        toast.error("Error al actualizar fila");
      }
    } catch (error) {
      toast.error("Error al actualizar fila");
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("¿Estás seguro de eliminar esta fila?")) return;
    try {
      const response = await fetch(`/api/table-rows/${id}`, {
        method: "DELETE",
      });
      if (response.ok) {
        toast.success("Fila eliminada exitosamente");
        fetchRows();
      } else {
        toast.error("Error al eliminar fila");
      }
    } catch (error) {
      toast.error("Error al eliminar fila");
    }
  };

  const renderFormFields = () => (
    <div className="grid gap-4">
      {validColumns.map((col) => (
        <div key={col.value}>
          <Label htmlFor={col.value}>{col.label}</Label>
          {col.type === "text" && (
            <Input
              id={col.value}
              value={formData[col.value] || ""}
              onChange={(e) => setFormData({ ...formData, [col.value]: e.target.value })}
            />
          )}
          {col.type === "number" && (
            <Input
              id={col.value}
              type="number"
              value={formData[col.value] || ""}
              onChange={(e) => setFormData({ ...formData, [col.value]: Number(e.target.value) })}
            />
          )}
          {col.type === "date" && (
            <Input
              id={col.value}
              type="date"
              value={formData[col.value] || ""}
              onChange={(e) => {
                const value = e.target.value; // YYYY-MM-DD

                // 🔒 Normalizar a formato Sanity-safe
                const isoDate = value
                  ? new Date(`${value}T00:00:00Z`).toISOString().split("T")[0]
                  : "";

                setFormData({
                  ...formData,
                  [col.value]: isoDate,
                });
              }}
            />
          )}
          {col.type === "boolean" && (
            <div className="flex items-center space-x-2">
              <input
                id={col.value}
                type="checkbox"
                checked={formData[col.value] || false}
                onChange={(e) => setFormData({ ...formData, [col.value]: e.target.checked })}
              />
              <Label htmlFor={col.value} className="text-sm font-normal">
                {formData[col.value] ? "Activo" : "Inactivo"}
              </Label>
            </div>
          )}
        </div>
      ))}
    </div>
  );

  const renderViewFields = () => (
    <div className="grid gap-4">
      {validColumns.map((col) => {
        let value = currentRow?.data[col.value] || "N/A";
        if (col.type === "date" && value !== "N/A") {
          value = new Date(value).toLocaleDateString();
        }
        if (col.type === "boolean") {
          value = value ? "Sí" : "No";
        }
        return (
          <div key={col.value}>
            <Label>{col.label}</Label>
            <p className="text-sm text-muted-foreground">{value}</p>
          </div>
        );
      })}
    </div>
  );

  if (loading) return <div className="flex justify-center items-center p-8"><div>Cargando...</div></div>;

  return (
    <Card>
      <CardHeader className="flex flex-row justify-between">
        <CardTitle>{title || "Tabla Dinámica"}</CardTitle>
        <div className=" flex justify-end">
          {isFeatureAllowed('create') && (
            <Button onClick={() => { setDialogMode('create'); setFormData({}); setIsDialogOpen(true); }}>
              <Plus className="w-4 h-4 mr-2" />Crear Nuevo
            </Button>
          )}
        </div>

      </CardHeader>
      <CardContent className="space-y-4">
        {isFeatureAllowed('filters') && (
          <div className="flex justify-between items-center">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                placeholder="Buscar..."
                value={globalFilter}
                onChange={(event) => setGlobalFilter(event.target.value)}
                className="w-[30vw] pl-10"
              />
            </div>
          </div>
        )}
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              {table.getHeaderGroups().map((headerGroup) => (
                <TableRow key={headerGroup.id}>
                  {headerGroup.headers.map((header) => (
                    <TableHead key={header.id}>
                      {header.isPlaceholder ? null : flexRender(header.column.columnDef.header, header.getContext())}
                    </TableHead>
                  ))}
                </TableRow>
              ))}
            </TableHeader>
            <TableBody>
              {table.getRowModel().rows?.length ? (
                table.getRowModel().rows.map((row) => (
                  <TableRow key={row.id}>
                    {row.getVisibleCells().map((cell) => (
                      <TableCell key={cell.id}>
                        {flexRender(cell.column.columnDef.cell, cell.getContext())}
                      </TableCell>
                    ))}
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell colSpan={validColumns.length + 1} className="h-24 text-center">
                    No hay filas.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </div>

        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>
                {dialogMode === 'create' ? 'Crear Nueva Fila' : dialogMode === 'edit' ? 'Editar Fila' : 'Ver Detalles'}
              </DialogTitle>
            </DialogHeader>
            {dialogMode === 'view' ? renderViewFields() : renderFormFields()}
            <div className="flex justify-end gap-2">
              <Button variant="outline" onClick={() => setIsDialogOpen(false)}>
                {dialogMode === 'view' ? 'Cerrar' : 'Cancelar'}
              </Button>
              {dialogMode !== 'view' && (
                <Button onClick={dialogMode === 'create' ? handleCreate : handleEdit}>
                  {dialogMode === 'create' ? 'Crear' : 'Actualizar'}
                </Button>
              )}
            </div>
          </DialogContent>
        </Dialog>
      </CardContent>
    </Card>
  );
}
