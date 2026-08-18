require("dotenv").config();

if (!process.env.OPENAI_API_KEY) {
  console.log("❌ No se encontró OPENAI_API_KEY");
  process.exit(1);
}

console.log("✅ API Key encontrada");