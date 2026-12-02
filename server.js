const { startServer } = require("./application");

startServer().catch((error) => {
  console.error("No se pudo conectar a MongoDB Atlas:", error.message);
  process.exitCode = 1;
});
