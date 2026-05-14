// src/main.ts
import { app } from "./app";

app.listen(3000, ({ hostname, port }) => {
  console.log(`TikTakTuk API running on port http://${hostname}:${port}`);
});