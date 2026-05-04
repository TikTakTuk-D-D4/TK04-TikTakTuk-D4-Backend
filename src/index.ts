// src/main.ts
import { Elysia } from 'elysia'
const app = new Elysia()
  .get('/', () => 'TikTakTuk is Running')
  .get('/ping', () => ({ ok: true }))
// start the server on port 3000
app.listen(3000, ({ hostname, port }) => {
  console.log(`TikTakTuk API running on port http://${hostname}:${port}`)
})