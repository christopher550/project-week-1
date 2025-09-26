# Innovative School Library App MVP

This is a Minimum Viable Product (MVP) for a modern school library app, built with HTML, CSS, and JavaScript. It addresses the challenges outlined in the problem statement by providing digital resource engagement, basic inventory/circulation management, and user services. The app uses a local JSON file as a simulated database and `localStorage` for persistence.

## Features
- **User  Interface (index.html)**:
  - Browse and search/filter books by title, author, or subject.
  - Simple borrowing/reservation: Toggle availability and note borrower name.
  - Simulated QR/barcode scanning via ISBN input (enter ISBN and press Enter to borrow).
- **Admin Dashboard (admin.html)**:
  - Add new books to inventory.
  - Update existing books (by ID).
  - View basic circulation reports (e.g., total/available/borrowed books, subjects).
- **Data**: Initial database in `data.json` with 5 KNEC textbooks. Changes persist via `localStorage`.
- **Responsive Design**: Works on mobile and desktop.
- **No Backend/Server**: Client-side only. In production, replace with a real API (e.g., Node.js/Express with PostgreSQL).

## Setup & Usage
1. Clone or download the project files into a folder (e.g., `school-library-app`).
2. Ensure `db.json` is in the root folder.
3. Open `index.html` in a web browser for the user app.

5. **Test Borrowing**: Search for a book, click "Borrow", enter a name. Status updates in real-time.
6. **Persistence**: Refresh the page—changes (e.g., borrowed status) are saved.

## Limitations (MVP Scope)
- No real authentication (as requested).
- No push notifications or advanced recommendations (can be added later).
- QR scanning is simulated (text input); for real scanning, integrate a JS library like js