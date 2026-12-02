# MediCare+ API

Run `npm --prefix backend start` from the repository root with Node.js 22.
In a second terminal, run `npm --prefix frontend install` and
`npm --prefix frontend run dev`. Open `http://localhost:8080`.
Vite forwards same-origin API calls to `127.0.0.1:3001`.

Create a patient or doctor account through the frontend to get started. The
server keeps accounts, sessions, medication records and caregiver requests in
memory. Restarting it clears all records. Use sample data for local development.

The API supports health checks, signup, login, logout, account lookup,
medication listing, creation and deletion, and caregiver request recording.
Caregiver requests are recorded locally. Delivery, live reporting, video and
AI integrations require separate services. Prescription OCR runs in the frontend.
