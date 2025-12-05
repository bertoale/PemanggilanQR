"use client";

import ConfirmDelete from "@/components/kelas/confirm-dialog";
import { kelasService } from "@/services/kelasService";
import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import KelasTable from "@/components/kelas/kelas-table";
import KelasDialog from "@/components/kelas/kelas-dialog";

export default function KelasPage() {
  const [loading, setLoading] = useState(false);
  const [kelas, setKelas] = useState([]);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [dialogLoading, setDialogLoading] = useState(false);
  const [selectedKelas, setSelectedKelas] = useState<any>(null);
  const [dialogMode, setDialogMode] = useState<"create" | "edit">("create");
  const [deleteId, setDeleteId] = useState<number | null>(null);
  const [confirmOpen, setConfirmOpen] = useState(false);

  const fetchKelas = async () => {
    setLoading(true);
    try {
      const data = await kelasService.GetAll();
      setKelas(data);
    } catch (error) {
      console.error("Error fetching kelas:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleCreate = () => {
    setSelectedKelas(null);
    setDialogMode("create");
    setDialogOpen(true);
  };

  const handleEdit = (kelas: any) => {
    setSelectedKelas({
      id: kelas.id,
      name: kelas.name,
    });
    setDialogMode("edit");
    setDialogOpen(true); // <-- pastikan ini ada!
  };

  const handleDialogSubmit = async (data: any) => {
    setDialogLoading(true);
    try {
      const KelasData = {
        name: data.name,
      };

      if (dialogMode === "create") {
        await kelasService.Create(KelasData);
      } else {
        await kelasService.Update(selectedKelas.id, KelasData);
      }
      setDialogOpen(false);
      fetchKelas();
    } catch (error) {
      alert("Error saving kelas");
      console.error("Error saving kelas:", error);
    } finally {
      setDialogLoading(false);
    }
  };

  const handleDeleteClick = (id: number) => {
    setDeleteId(id);
    setConfirmOpen(true);
  };

  const handleDelete = async (id: number) => {
    if (!id) return;
    setLoading(true);
    try {
      await kelasService.Delete(id);
      fetchKelas();
    } catch (error) {
      alert("Error deleting kelas");
      console.error("Error deleting kelas:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchKelas();
  }, []);

  return (
    <div>
      <div className="flex justify-between mb-4">
        <h1 className="text-2xl font-bold">Manajemen Kelas</h1>
        <Button onClick={handleCreate}>Tambah Kelas</Button>
      </div>
      {loading ? (
        <div>Loading...</div>
      ) : (
        <KelasTable
          kelas={kelas}
          onEdit={handleEdit}
          onDeleteClick={handleDeleteClick}
        />
      )}
      <KelasDialog
        open={dialogOpen}
        onClose={() => setDialogOpen(false)}
        onSubmit={handleDialogSubmit}
        initialData={selectedKelas}
        loading={dialogLoading}
      />
      <ConfirmDelete
        open={confirmOpen}
        title="Hapus Kelas"
        description="apakah anda yakin menghapus kelas ini? tindakan ini tidak dapat dibatalkan."
        onCancel={() => {
          setConfirmOpen(false);
          setDeleteId(null);
        }}
        onConfirm={() => deleteId && handleDelete(deleteId)}
        confirmText="Delete"
        loading={dialogLoading}
      />
    </div>
  );
}
