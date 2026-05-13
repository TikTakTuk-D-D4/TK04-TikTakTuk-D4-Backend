import { app } from "./app";

const port = Number(process.env.PORT || 3000);

app.listen(port, ({ hostname, port: activePort }) => {
  console.log(`TikTakTuk API running on http://${hostname}:${activePort}`);
});
