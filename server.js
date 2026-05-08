import express from "express";

import cors from "cors";
const PORT = 8000;
const app = express();
import router from "./routes/task.js";
app.use(cors());
app.use(express.json());
app.use("/tasks", router);


app.listen(PORT, () => {
  console.log(`Server is running on port http://localhost:${PORT}`);
});