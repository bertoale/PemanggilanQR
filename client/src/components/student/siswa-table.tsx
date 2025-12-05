import { Pencil, Trash, Eye } from "lucide-react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
  TableCaption,
} from "@/components/ui/table";

export interface Siswa {
  id: number;
  name: string;
  class_id: number;
  class: string;
}

export default function SiswaTable({
  siswa,
  onEdit,
  onDelete,
  onDeleteClick,
  onViewQR,
}: {
  siswa: Siswa[];
  onEdit?: (siswa: Siswa) => void;
  onDelete?: (id: number) => void;
  onDeleteClick?: (id: number) => void;
  onViewQR?: (siswa: Siswa) => void;
}) {
  const onHandleDeleteClick = (id: number) => {
    if (onDeleteClick) {
      onDeleteClick(id);
    }
  };
  return (
    <div className="w-full overflow-auto">
      <Table>
        <TableCaption>Daftar Siswa</TableCaption>
        <TableHeader>
          <TableRow className="hover:bg-transparent">
            <TableHead>Nama</TableHead>
            <TableHead>Kelas</TableHead>
            <TableHead className="text-center">Aksi</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {siswa.map((s) => (
            <TableRow
              key={s.id}
              className="*:border-border [&>:not(:last-child)]:border-r"
            >
              {" "}
              <TableCell>{s.name}</TableCell>
              <TableCell>{s.class}</TableCell>
              <TableCell className="text-center">
                <button
                  className="mr-2 text-black hover:text-green-800"
                  title="Lihat QR"
                  type="button"
                  onClick={() => onViewQR && onViewQR(s)}
                >
                  <Eye size={16} />
                </button>
                <button
                  className="mr-2 text-black hover:text-blue-800"
                  title="Edit"
                  type="button"
                  onClick={() => onEdit && onEdit(s)}
                >
                  <Pencil size={16} />
                </button>
                <button
                  className="text-black hover:text-red-800"
                  title="Hapus"
                  type="button"
                  onClick={() => onHandleDeleteClick(s.id)}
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
