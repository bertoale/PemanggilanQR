import React, { useState, useEffect } from "react";
import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogHeader,
  DialogFooter,
} from "../ui/dialog";
import { Input } from "../ui/input";
import { Button } from "../ui/button";
import { Label } from "../ui/label";
import { kelasService } from "@/services/kelasService";

interface Siswa {
  id?: number;
  name: string;
  class_id: number;
}

interface Kelas {
  id: number;
  name: string;
}

interface SiswaDialogProps {
  open: boolean;
  onClose: () => void;
  onSubmit: (data: Siswa) => void;
  initialData?: Siswa;
  loading?: boolean;
}

export default function SiswaDialog({
  open,
  onClose,
  onSubmit,
  initialData,
  loading = false,
}: SiswaDialogProps) {
  const [form, setForm] = useState<Siswa>({
    name: "",
    class_id: 0,
  });

  const [kelasList, setKelasList] = useState<Kelas[]>([]);
  const [loadingKelas, setLoadingKelas] = useState(false);

  useEffect(() => {
    if (open) {
      fetchKelas();
    }
  }, [open]);

  useEffect(() => {
    if (initialData) {
      setForm(initialData);
    } else {
      setForm({ name: "", class_id: 0 });
    }
  }, [initialData]);

  const fetchKelas = async () => {
    setLoadingKelas(true);
    try {
      const data = await kelasService.GetAll();
      setKelasList(data);
    } catch (error) {
      console.error("Error fetching kelas:", error);
    } finally {
      setLoadingKelas(false);
    }
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setForm({
      ...form,
      [name]: name === "class_id" ? parseInt(value) : value,
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(form);
  };

  return (
    <Dialog open={open} onOpenChange={(val) => !val && onClose()}>
      <DialogContent className="max-w-full w-[95vw] sm:w-[600px] flex flex-col items-center justify-center">
        <div className="w-full">
          <DialogHeader>
            <DialogTitle className="text-lg font-bold">
              {initialData ? "Edit Siswa" : "Tambah Siswa"}
            </DialogTitle>
          </DialogHeader>
          <form onSubmit={handleSubmit} className="grid grid-cols-2 gap-4 mt-2">
            <div className="flex flex-col gap-1 col-span-2">
              <Label className="block text-sm font-medium mb-1">
                Nama Siswa
              </Label>
              <Input
                name="name"
                value={form.name}
                onChange={handleChange}
                placeholder="Masukkan nama siswa"
                required
              />
            </div>

            <div className="flex flex-col gap-1 col-span-2">
              <Label className="block text-sm font-medium mb-1">Kelas</Label>
              <select
                name="class_id"
                value={form.class_id}
                onChange={handleChange}
                className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50"
                required
                disabled={loadingKelas}
              >
                <option value="">
                  {loadingKelas ? "Memuat..." : "Pilih Kelas"}
                </option>
                {kelasList.map((kelas) => (
                  <option key={kelas.id} value={kelas.id}>
                    {kelas.name}
                  </option>
                ))}
              </select>
            </div>

            <DialogFooter className="flex flex-row justify-end gap-2 col-span-2 mt-4">
              <Button
                type="button"
                variant={"secondary"}
                onClick={onClose}
                disabled={loading}
              >
                Batal
              </Button>
              <Button type="submit" disabled={loading || loadingKelas}>
                {loading ? "Menyimpan..." : initialData ? "Update" : "Simpan"}
              </Button>
            </DialogFooter>
          </form>
        </div>
      </DialogContent>
    </Dialog>
  );
}
