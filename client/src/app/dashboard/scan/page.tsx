"use client";

import { Html5QrcodeScanner } from "html5-qrcode";
import { useEffect } from "react";
import { siswaService } from "@/services/siswaService";

export default function ScanPage() {
  function playBeep() {
    const ctx = new (window.AudioContext || window.AudioContext)();
    const oscillator = ctx.createOscillator();
    const gain = ctx.createGain();

    oscillator.type = "sine";
    oscillator.frequency.setValueAtTime(700, ctx.currentTime);
    gain.gain.setValueAtTime(0.2, ctx.currentTime);

    oscillator.connect(gain);
    gain.connect(ctx.destination);

    oscillator.start();
    oscillator.stop(ctx.currentTime + 0.15); // 150ms beep
  }

  useEffect(() => {
    let lastScanTime = 0; // untuk jeda 5 detik

    const scanner = new Html5QrcodeScanner(
      "reader",
      { fps: 10, qrbox: 250 },
      false
    );

    scanner.render(
      async (decodedText) => {
        const now = Date.now();

        // 1️⃣ Rate Limit 5 detik
        if (now - lastScanTime < 5000) {
          console.log("Tunggu 5 detik sebelum scan berikutnya...");
          return;
        }

        lastScanTime = now;
        playBeep();

        console.log("QR Data:", decodedText);

        // 2️⃣ Ambil ID dari QR (QR berisi JSON: {"id":5})
        let id = null;
        try {
          const data = JSON.parse(decodedText);
          id = data.id;
        } catch (err) {
          console.error("QR tidak valid");
          return;
        }

        if (!id) {
          console.error("ID tidak ditemukan di QR");
          return;
        } // 3️⃣ Fetch data dari Backend
        try {
          const student = await siswaService.GetById(id);
          console.log("Student Data:", student);

          const textToSpeak = `${student.name} kelas ${student.class} dijemput`;
          console.log("Speak:", textToSpeak);

          // 4️⃣ Speech
          const utter = new SpeechSynthesisUtterance(textToSpeak);
          utter.lang = "id-ID";
          speechSynthesis.speak(utter);
        } catch (err) {
          console.error(err);
        }
      },
      (error) => {
        // QR gagal dibaca → abaikan
      }
    );

    return () => {
      scanner.clear();
    };
  }, []);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-100 p-6">
      <div className="w-full max-w-md bg-white shadow-lg rounded-2xl p-6">
        <h2 className="text-2xl font-semibold text-center text-gray-800 mb-4">
          Scan QR Penjemputan Murid
        </h2>

        <p className="text-center text-gray-600 mb-4">
          Arahkan kamera ke QR Code siswa untuk memulai proses penjemputan.
        </p>

        <div
          id="reader"
          className="w-full overflow-hidden rounded-xl border border-gray-300 shadow-sm"
        ></div>
      </div>
    </div>
  );
}
