export const generateStudentCard = async (
  studentName: string,
  studentClass: string,
  qrImageUrl: string
): Promise<Blob> => {
  // Ukuran kartu dalam piksel (300 DPI)
  // 18.5 cm = 2185 px, 10.5 cm = 1240 px
  const cardWidth = 2185;
  const cardHeight = 1240;

  // Create canvas
  const canvas = document.createElement("canvas");
  canvas.width = cardWidth;
  canvas.height = cardHeight;
  const ctx = canvas.getContext("2d");

  if (!ctx) {
    throw new Error("Failed to get canvas context");
  }

  // Background gradient (putih ke biru muda)
  const gradient = ctx.createLinearGradient(0, 0, 0, cardHeight);
  gradient.addColorStop(0, "#ffffff");
  gradient.addColorStop(1, "#e3f2fd");
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, cardWidth, cardHeight);

  // Border biru
  ctx.strokeStyle = "#1976d2";
  ctx.lineWidth = 10;
  ctx.strokeRect(5, 5, cardWidth - 10, cardHeight - 10);

  // Header - strip biru atas
  ctx.fillStyle = "#1976d2";
  ctx.fillRect(0, 0, cardWidth, 150);

  // Judul "KARTU SISWA"
  ctx.fillStyle = "#ffffff";
  ctx.font = "bold 80px Arial";
  ctx.textAlign = "center";
  ctx.fillText("KARTU PENJEMPUTAN SISWA", cardWidth / 2, 105);

  // Nama Siswa (merah, bold)
  ctx.fillStyle = "#d32f2f";
  ctx.font = "bold 90px Arial";
  ctx.textAlign = "center";
  ctx.fillText(studentName.toUpperCase(), cardWidth / 2, 300);

  // Kelas (merah, medium)
  ctx.fillStyle = "#c62828";
  ctx.font = "bold 70px Arial";
  ctx.fillText(` ${studentClass}`, cardWidth / 2, 420);

  // Load dan draw QR code
  return new Promise((resolve, reject) => {
    const qrImage = new Image();
    qrImage.crossOrigin = "anonymous";

    qrImage.onload = () => {
      // QR code di tengah bawah
      const qrSize = 600;
      const qrX = (cardWidth - qrSize) / 2;
      const qrY = 520;

      // Background putih untuk QR
      ctx.fillStyle = "#ffffff";
      ctx.fillRect(qrX - 20, qrY - 20, qrSize + 40, qrSize + 40);

      // Border hitam tipis untuk QR
      ctx.strokeStyle = "#000000";
      ctx.lineWidth = 3;
      ctx.strokeRect(qrX - 20, qrY - 20, qrSize + 40, qrSize + 40);

      // Draw QR code
      ctx.drawImage(qrImage, qrX, qrY, qrSize, qrSize);

      // Footer - garis biru bawah
      ctx.fillStyle = "#1976d2";
      ctx.fillRect(0, cardHeight - 40, cardWidth, 40);

      // Convert canvas to blob
      canvas.toBlob((blob) => {
        if (blob) {
          resolve(blob);
        } else {
          reject(new Error("Failed to generate card"));
        }
      }, "image/png");
    };

    qrImage.onerror = () => {
      reject(new Error("Failed to load QR image"));
    };

    qrImage.src = qrImageUrl;
  });
};
