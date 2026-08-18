require("dotenv").config();

const fs = require("fs");
const OpenAI = require("openai");

const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

const texto = `
Castrar a tus animales es un beneficio para toda la comunidad.

Evita crías no deseadas en el hogar, previene enfermedades,
reduce las mordeduras y disminuye los accidentes de tránsito.

También ayuda a reducir el abandono y el maltrato animal.

Bragado protege la vida de los animales y la salud pública.

Vos sos parte de esto.

Castrá gratis a tu animal en el Servicio de Zoonosis.
`;

async function generar() {
  console.log("🎙️ Generando locución con NOVA...");

  const audio = await client.audio.speech.create({
    model: "gpt-4o-mini-tts",
    voice: "nova",
    input: texto,
    instructions: `
      Voz de locutor institucional.
      Español argentino.
      Tono optimista, cálido y enérgico.
      Sonido profesional de publicidad radial.
      Pronunciación clara y natural.
      Ritmo dinámico pero fácil de entender.
      Hacer pausas naturales entre las frases.
      Dar un poco más de énfasis a:
      "Vos sos parte de esto"
      y
      "Castrá gratis a tu animal en el Servicio de Zoonosis".
    `,
    response_format: "mp3",
  });

  const buffer = Buffer.from(await audio.arrayBuffer());

  fs.writeFileSync("locucion_nova.mp3", buffer);

  console.log("✅ Listo: locucion_nova.mp3");
}

generar().catch((error) => {
  console.error("❌ Error:", error.message);
});