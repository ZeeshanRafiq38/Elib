// console.log("Starting server...");
import { config } from "./src/config/config";
import app from "./src/app";

const startServer = () => {
  const PORT = config.PORT || 3000;

  app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
  });
};

startServer();
