import { Pencil, Trash } from "lucide-react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
  TableCaption,
} from "@/components/ui/table";
import { on } from "events";

export interface Kelas {
  id: number;
  name: string;
}

export default function KelasTable({
  kelas,
  onEdit,
  onDelete,
  onDeleteClick,
}: {
  kelas: Kelas[];
  onEdit?: (kelas: Kelas) => void;
  onDelete?: (id: number) => void;
  onDeleteClick?: (id: number) => void;
}) {
  const onHandleDeleteClick = (id: number) => {
    if (onDeleteClick) {
      onDeleteClick(id);
    }
  };
  return (
    <div className="w-full overflow-auto">
      <Table>
        <TableCaption>Daftar Kelas</TableCaption>
        <TableHeader>
          <TableRow className="hover:bg-transparent">
            <TableHead>Name</TableHead>
            <TableHead className="text-center">Aksi</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {kelas.map((k) => (
            <TableRow
              key={k.id}
              className="*:border-border [&>:not(:last-child)]:border-r"
            >
              <TableCell>{k.name}</TableCell>
              <TableCell className="text-center">
                <button
                  className="mr-2 text-black hover:text-blue-800"
                  title="Edit"
                  type="button"
                  onClick={() => onEdit && onEdit(k)}
                >
                  <Pencil size={16} />
                </button>
                <button
                  className="text-black hover:text-red-800"
                  title="Hapus"
                  type="button"
                  onClick={() => onHandleDeleteClick(k.id)}
                >
                  <Trash size={16} />
                </button>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
