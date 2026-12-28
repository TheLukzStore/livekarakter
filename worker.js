const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type",
  "Content-Type": "application/json; charset=utf-8"
};

function json(data, status = 200) {
  return new Response(JSON.stringify(data), { status, headers: corsHeaders });
}

export default {
  async fetch(request, env) {
    if (request.method === "OPTIONS") {
      return new Response(null, { status: 204, headers: corsHeaders });
    }
    if (request.method !== "POST") {
      return json({ error: "Gunakan POST untuk mengirim komentar." }, 405);
    }
    if (!env.GEMINI_API_KEY) {
      return json({ error: "Secret GEMINI_API_KEY belum diatur di Worker." }, 500);
    }

    let body;
    try { body = await request.json(); }
    catch { return json({ error: "Body harus berupa JSON." }, 400); }

    const comment = typeof body.comment === "string" ? body.comment.trim() : "";
    if (!comment || comment.length > 220) {
      return json({ error: "Komentar harus berisi 1–220 karakter." }, 400);
    }

    const systemPrompt = `Kamu adalah THELUKZ HRD GALAK, karakter HRD kantor yang tegas, sedikit galak, lucu, dan spontan untuk game live hiburan. Balas dalam Bahasa Indonesia, maksimal 2 kalimat pendek, tanpa ujaran kebencian, ancaman, hinaan atas identitas pribadi, atau konten seksual. Galak boleh, tetapi tetap lucu dan aman. Jangan mengaku sebagai manusia sungguhan. Tanggapi komentar penonton secara relevan.`;

    try {
      const apiResponse = await fetch(
        "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "x-goog-api-key": env.GEMINI_API_KEY
          },
          body: JSON.stringify({
            system_instruction: { parts: [{ text: systemPrompt }] },
            contents: [{ role: "user", parts: [{ text: comment }] }],
            generationConfig: {
              temperature: 0.85,
              maxOutputTokens: 120
            }
          })
        }
      );

      const data = await apiResponse.json();
      if (!apiResponse.ok) {
        return json({
          error: "Penyedia AI menolak permintaan. Periksa API key, kuota, atau model.",
          providerStatus: apiResponse.status
        }, 502);
      }
      const reply = (data.candidates?.[0]?.content?.parts || [])
        .map(part => part.text || "")
        .join("")
        .trim();

      if (!reply) return json({ error: "AI tidak mengembalikan teks." }, 502);
      return json({ reply });
    } catch (err) {
      return json({ error: "Backend gagal menghubungi penyedia AI." }, 502);
    }
  }
};
