# Portaria API — Módulo de Login (Admin)

Passos rápidos:

1. Copie `.env.example` para `.env` e configure as variáveis.
2. Crie o banco MySQL `portaria_db` (ou o nome que preferir).
3. Rode `npm install`.
4. Rode `npm run seed-admin` para criar a tabela e um admin inicial.
5. Rode `npm start` ou `npm run dev`.

Endpoints:

- POST /auth/login
  - body: `{ "email": "admin@exemplo.com", "password": "senha123" }`
  - resposta: `{ "token": "...", "user": { "id", "email", "name" } }`

Exemplo com curl:

```bash
curl -X POST http://localhost:3000/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"admin@exemplo.com","password":"senha123"}'
```
