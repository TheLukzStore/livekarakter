// Contoh kerangka backend Node.js (belum menghubungkan penyedia AI).
// Jalankan hanya setelah menambahkan validasi, rate limit, dan integrasi provider.
import express from "express";
const app = express();
app.use(express.json({ limit: "2kb" }));

app.post("/api/chat", async (req, res) => {
  const comment = typeof req.body?.comment === "string" ? req.body.comment.trim() : "";
  if (!comment || comment.length > 220) {
    return res.status(400).json({ error: "Komentar tidak valid." });
  }

  // TODO: Panggil penyedia AI di sini menggunakan API key dari environment server.
  // Contoh respons sementara ini BUKAN jawaban AI:
  return res.json({
    reply: "Endpoint backend contoh aktif, tetapi provider AI belum dikonfigurasi."
  });
});

app.listen(process.env.PORT || 3000, () => {
  console.log("Backend contoh berjalan.");
});
