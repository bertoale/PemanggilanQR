"use client";
import { siswaService } from "@/services/siswaService";
import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import SiswaTable from "@/components/student/siswa-table";
import SiswaDialog from "@/components/student/siswa-dialog";
import ConfirmDelete from "@/components/student/confirm-dialog";
import QRDialog from "@/components/student/qr-dialog";
import { generateStudentCard } from "@/lib/card-generator";

export default function SiswaPage() {
  const [loading, setLoading] = useState(false);
  const [siswa, setSiswa] = useState([]);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [dialogLoading, setDialogLoading] = useState(false);
  const [selectedSiswa, setSelectedSiswa] = useState<any>(null);
  const [dialogMode, setDialogMode] = useState<"create" | "edit">("create");
  const [deleteId, setDeleteId] = useState<number | null>(null);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [qrDialogOpen, setQrDialogOpen] = useState(false);
  const [qrData, setQrData] = useState<{
    name: string;
    class: string;
    imageUrl: string;
    id: number;
  } | null>(null);

  const fetchSiswa = async () => {
    setLoading(true);
    try {
      const data = await siswaService.GetAll();
      setSiswa(data);
    } catch (error) {
      console.error("Error fetching siswa:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleViewQR = async (siswa: any) => {
    try {
      const qrBlob = await siswaService.GetQR(siswa.id);
      const url = URL.createObjectURL(qrBlob);

      setQrData({
        name: siswa.name,
        class: siswa.class,
        imageUrl: url,
        id: siswa.id,
      });
      setQrDialogOpen(true);
    } catch (error) {
      console.error("Error fetching QR code:", error);
      alert("Gagal memuat QR code");
    }
  };
  const handleDownloadQR = async () => {
    if (!qrData) return;

    try {
      const cardBlob = await generateStudentCard(
        qrData.name,
        qrData.class,
        qrData.imageUrl
      );

      const url = URL.createObjectURL(cardBlob);
      const link = document.createElement("a");
      link.href = url;
      link.download = `kartu_siswa_${qrData.name.replace(/\s+/g, "_")}.png`;
      document.body.appendChild(link);
      link.click();
      link.remove();
      URL.revokeObjectURL(url);
    } catch (error) {
      console.error("Error generating card:", error);
      throw error;
    }
  };

  const handleCloseQRDialog = () => {
    if (qrData) {
      URL.revokeObjectURL(qrData.imageUrl);
    }
    setQrDialogOpen(false);
    setQrData(null);
  };

  const handleCreate = () => {
    setSelectedSiswa(null);
    setDialogMode("create");
    setDialogOpen(true);
  };

  const handleEdit = (siswa: any) => {
    setSelectedSiswa({
      id: siswa.id,
      name: siswa.name,
      class_id: siswa.class_id,
    });
    setDialogMode("edit");
    setDialogOpen(true);
  };
  const handleDialogSubmit = async (data: any) => {
    setDialogLoading(true);
    try {
      const SiswaData = {
        name: data.name,
        class_id: data.class_id,
      };
      if (dialogMode === "create") {
        await siswaService.Create(SiswaData);
      } else {
        await siswaService.Update(selectedSiswa.id, SiswaData);
      }
      setDialogOpen(false);
      fetchSiswa();
    } catch (error) {
      alert("Error menyimpan siswa");
      console.error("Error submitting dialog:", error);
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
    setDialogLoading(true);
    try {
      await siswaService.Delete(id);
      setConfirmOpen(false);
      setDeleteId(null);
      fetchSiswa();
    } catch (error) {
      alert("Error menghapus siswa");
      console.error("Error deleting siswa:", error);
    } finally {
      setDialogLoading(false);
    }
  };

  useEffect(() => {
    fetchSiswa();
  }, []);

  return (
    <div>
      <div className="flex justify-between mb-4">
        <h1 className="text-2xl font-bold">Manajemen Siswa</h1>
        <Button onClick={handleCreate}>Tambah Siswa</Button>
      </div>
      {loading ? (
        <div>Loading...</div>
      ) : (
        <SiswaTable
          siswa={siswa}
          onEdit={handleEdit}
          onDeleteClick={handleDeleteClick}
          onViewQR={handleViewQR}
        />
      )}
      <SiswaDialog
        open={dialogOpen}
        onClose={() => setDialogOpen(false)}
        onSubmit={handleDialogSubmit}
        initialData={selectedSiswa}
        loading={dialogLoading}
      />
      <ConfirmDelete
        open={confirmOpen}
        title="Hapus Siswa"
        description="Apakah Anda yakin menghapus siswa ini? Tindakan ini tidak dapat dibatalkan."
        onCancel={() => {
          setConfirmOpen(false);
          setDeleteId(null);
        }}
        onConfirm={() => deleteId && handleDelete(deleteId)}
        confirmText="Hapus"
        loading={dialogLoading}
      />{" "}
      {qrData && (
        <QRDialog
          open={qrDialogOpen}
          onClose={handleCloseQRDialog}
          studentName={qrData.name}
          studentClass={qrData.class}
          qrImageUrl={qrData.imageUrl}
          onDownloadCard={handleDownloadQR}
        />
      )}
    </div>
  );
}
