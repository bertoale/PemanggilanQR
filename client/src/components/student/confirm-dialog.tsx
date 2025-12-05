import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";

interface ConfirmDialogProps {
  open: boolean;
  title: string;
  description: string;
  onConfirm: () => void;
  onCancel: () => void;
  cancelText?: string;
  confirmText?: string;
  loading?: boolean;
}

export default function ConfirmDialog({
  open,
  title = "Apakah Anda yakin?",
  description = "Tindakan ini tidak dapat dibatalkan.",
  onCancel,
  onConfirm,
  cancelText = "Batal",
  confirmText = "Konfirmasi",
  loading = false,
}: ConfirmDialogProps) {
  return (
    <Dialog open={open} onOpenChange={(val) => !val && onCancel()}>
      <DialogContent className="max-w-xs">
        <DialogHeader>
          <DialogTitle>{title}</DialogTitle>
          <div>{description}</div>
          <DialogFooter className="flex flex-row justify-end gap-2 mt-4">
            <Button variant={"secondary"} onClick={onCancel} disabled={loading}>
              {cancelText}
            </Button>
            <Button
              variant={"destructive"}
              onClick={onConfirm}
              disabled={loading}
            >
              {loading ? "Memproses..." : confirmText}
            </Button>
          </DialogFooter>
        </DialogHeader>
      </DialogContent>
    </Dialog>
  );
}
