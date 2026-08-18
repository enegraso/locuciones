require("dotenv").config();

const fs = require("fs");
const OpenAI = require("openai");

const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

const texto = `
Castrar a tus animales a partir de los 5 meses, primer celo o alzada, es un beneficio para toda la comunidad.

Evita crías no deseadas en el hogar, previene enfermedades,
reduce las mordeduras y disminuye los accidentes de tránsito.

También ayuda a reducir el abandono y el maltrato animal.

Bragado protege la vida de los animales y la salud pública.

Vos sos parte de esto.

Castrá gratis a tu animal en el Servicio de Zoonosis.
`;

const voces = ["coral", "nova", "alloy", "onyx"];

async function generar() {
  for (const voz of voces) {
    console.log(`🎙️ Generando voz ${voz}...`);

    const audio = await client.audio.speech.create({
      model: "gpt-4o-mini-tts",
      voice: voz,
      input: texto,
      instructions: `
        Voz de locutor institucional.
        Español argentino.
        Tono optimista, cálido y enérgico.
        Pronunciación clara y natural.
        Ritmo dinámico pero fácil de entender.
        Hacer pausas naturales entre las frases.
        Dar especial énfasis a:
        "Vos sos parte de esto"
        y
        "Castrá gratis a tu animal en el Servicio de Zoonosis".
      `,
      response_format: "mp3",
    });

    const buffer = Buffer.from(await audio.arrayBuffer());

    const archivo = `voz_${voz}.mp3`;

    fs.writeFileSync(archivo, buffer);

    console.log(`✅ Creado: ${archivo}`);
  }

  console.log("\n🎉 ¡Listo! Se generaron las 4 voces.");
}

generar().catch((error) => {
  console.error("❌ Error:", error.message);
});