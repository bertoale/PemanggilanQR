import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Download, Loader2 } from "lucide-react";
import { useState } from "react";

interface QRDialogProps {
  open: boolean;
  onClose: () => void;
  studentName: string;
  studentClass: string;
  qrImageUrl: string;
  onDownloadCard: () => Promise<void>;
}

export default function QRDialog({
  open,
  onClose,
  studentName,
  studentClass,
  qrImageUrl,
  onDownloadCard,
}: QRDialogProps) {
  const [downloading, setDownloading] = useState(false);

  const handleDownload = async () => {
    setDownloading(true);
    try {
      await onDownloadCard();
    } catch (error) {
      console.error("Error downloading card:", error);
      alert("Gagal mendownload kartu");
    } finally {
      setDownloading(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={(val) => !val && onClose()}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle className="text-lg font-bold">QR Code Siswa</DialogTitle>
        </DialogHeader>
        <div className="flex flex-col items-center gap-4 py-4">
          <div className="text-center">
            <p className="font-semibold text-lg">{studentName}</p>
            <p className="text-sm text-gray-600">Kelas: {studentClass}</p>
          </div>
          <div className="bg-white p-4 rounded-lg shadow-md">
            <img
              src={qrImageUrl}
              alt={`QR Code ${studentName}`}
              className="w-64 h-64 object-contain"
            />
          </div>
          <Button
            onClick={handleDownload}
            className="w-full"
            disabled={downloading}
          >
            {downloading ? (
              <>
                <Loader2 className="mr-2 animate-spin" size={16} />
                Generating...
              </>
            ) : (
              <>
                <Download className="mr-2" size={16} />
                Download Kartu Siswa
              </>
            )}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
