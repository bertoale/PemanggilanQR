import React, { useState, useEffect, use } from "react";
import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogHeader,
  DialogFooter,
  DialogClose,
} from "../ui/dialog";
import { Input } from "../ui/input";
import { Button } from "../ui/button";
import { Label } from "../ui/label";

interface Kelas {
  id?: string;
  name: string;
}

interface KelasDialogProps {
  open: boolean;
  onClose: () => void;
  onSubmit: (data: Kelas) => void;
  initialData?: Kelas;
  loading?: boolean;
}

export default function KelasDialog({
  open,
  onClose,
  onSubmit,
  initialData,
  loading = false,
}: KelasDialogProps) {
  const [form, setForm] = useState<Kelas>({
    name: "",
  });

  useEffect(() => {
    if (initialData) {
      setForm(initialData);
    } else {
      setForm({ name: "" });
    }
  }, [initialData]);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value });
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
              {initialData ? "Edit Kelas" : "Tambah Kelas"}
            </DialogTitle>
          </DialogHeader>
          <form onSubmit={handleSubmit} className="gap-4 mt-2">
            <div className="flex flex-col gap-1 col-span-2 sm:col-span-1">
              <Label className="block text-sm font-medium mb-1">
                Nama Kelas
              </Label>
              <Input
                name="name"
                value={form.name}
                onChange={handleChange}
                required
              />
            </div>
            <DialogFooter className="flex flex-row justify-end gap-2 col-span-2 mt-4">
              <Button
                type="button"
                variant={"secondary"}
                onClick={onClose}
                disabled={loading}
              >
                Cancel
              </Button>
              <Button type="submit" disabled={loading}>
                {loading ? "Saving..." : initialData ? "Update" : "Create"}
              </Button>
            </DialogFooter>
          </form>
        </div>
      </DialogContent>
    </Dialog>
  );
}
