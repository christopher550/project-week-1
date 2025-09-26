let books = [];

// Load books from JSON (simulates API fetch)
async function loadBooks() {
    try {
        const response = await fetch('books.json');
        books = await response.json();
        // Load any persisted changes from localStorage
        const persisted = localStorage.getItem('libraryBooks');
        if (persisted) {
            books = JSON.parse(persisted);
        }
        displayBooks(books);
    } catch (error) {
        console.error('Error loading books:', error);
        // Fallback: Use default books if JSON fails
        books = [
            { id: 1, title: "Spotlight Mathematics Form 1 (KNEC Approved)", author: "KIE", subject: "Mathematics", isbn: "9780199141234", availability: true, description: "Covers Form 1 math syllabus for Kenyan secondary schools." },
            { id: 2, title: "New Integrated English Form 2 (KNEC Approved)", author: "Longman", subject: "English", isbn: "9780582345678", availability: true, description: "Focuses on grammar, comprehension, and literature for Form 2." },
            { id: 3, title: "Kiswahili Mufti Form 3 (KNEC Approved)", author: "JKF", subject: "Kiswahili", isbn: "9789966123456", availability: false, description: "In-depth Kiswahili for Form 3, including poetry and prose." },
            { id: 4, title: "Understanding Biology Form 4 (KNEC Approved)", author: "Oxford", subject: "Biology", isbn: "9780195734567", availability: true, description: "Advanced biology topics for KCSE preparation." },
            { id: 5, title: "History and Government Form 1 (KNEC Approved)", author: "East African Publishers", subject: "History", isbn: "9789966256789", availability: true, description: "Introduction to Kenyan and world history for Form 1." }
        ];
        displayBooks(books);
    }
}

// For admin: Load and display books
function loadBooksForAdmin() {
    displayAdminBooks(books);
}

// Display books in user catalog
function displayBooks(filteredBooks = books) {
    const list = document.getElementById('books-list');
    list.innerHTML = '';
    filteredBooks.forEach(book => {
        const card = document.createElement('div');
        card.className = 'book-card';
        card.innerHTML = `
            <h3>${book.title}</h3>
            <p>Author: ${book.author}</p>
            <p>Subject: ${book.subject}</p>
            <p>Available: ${book.availability ? 'Yes' : 'No'}</p>
        `;
        card.onclick = () => showDetails(book);
        list.appendChild(card);
    });
}

// Display books in admin dashboard
function displayAdminBooks(adminBooks = books) {
    const list = document.getElementById('admin-books-list');
    list.innerHTML = '';
    adminBooks.forEach(book => {
        const card = document.createElement('div');
        card.className = 'book-card';
        card.innerHTML = `
            <h3>${book.title}</h3>
            <p>Author: ${book.author} | Subject: ${book.subject} | Available: ${book.availability ? 'Yes' : 'No'}</p>
            <button onclick="toggleAvailability(${book.id})">Toggle Availability</button>
            <button onclick="deleteBook(${book.id})">Delete</button>
        `;
        list.appendChild(card);
    });
}

// Search/Filter books
function searchBooks() {
    const query = document.getElementById('search-input').value.toLowerCase();
    const filtered = books.filter(book => 
        book.title.toLowerCase().includes(query) ||
        book.author.toLowerCase().includes(query) ||
        book.subject.toLowerCase().includes(query)
    );
    displayBooks(filtered);
}

// Show book details modal
function showDetails(book) {
    document.getElementById('details-title').textContent = book.title;
    document.getElementById('details-author').textContent = `Author: ${book.author}`;
    document.getElementById('details-subject').textContent = `Subject: ${book.subject}`;
    document.getElementById('details-isbn').textContent = `ISBN: ${book.isbn}`;
    document.getElementById('details-description').textContent = book.description;
    document.getElementById('details-availability').innerHTML = `Available: ${book.availability ? 'Yes' : 'No'}`;
    document.getElementById('book-id-input').value = book.id;
    document.getElementById('book-details').style.display = 'block';
}

// Close details modal
function closeDetails() {
    document.getElementById('book-details').style.display = 'none';
}

// Simulate borrow/reserve (toggle availability)
function borrowBook() {
    const id = parseInt(document.getElementById('book-id-input').value);
    const book = books.find(b => b.id === id);
    if (book && book.availability) {
        book.availability = false;
        localStorage.setItem('libraryBooks', JSON.stringify(books)); // Persist
        alert(`Book "${book.title}" reserved! It will be marked as unavailable.`);
        closeDetails();
        loadBooks(); // Refresh display
    } else if (book) {
        alert('Book is already borrowed or invalid ID.');
    } else {
        alert('Invalid Book ID.');
    }
}

// Admin: Toggle availability
function toggleAvailability(id) {
    const book = books.find(b => b.id === id);
    if (book) {
        book.availability = !book.availability;
        localStorage.setItem('libraryBooks', JSON.stringify(books));
        loadBooksForAdmin();
        generateReport();
    }
}

// Admin: Delete book
function deleteBook(id) {
    if (confirm('Delete this book?')) {
        books = books.filter(b => b.id !== id);
        localStorage.setItem('libraryBooks', JSON.stringify(books));
        loadBooksForAdmin();
        generateReport();
    }
}

// Admin: Add or update book
function addOrUpdateBook() {
    const id = parseInt(document.getElementById('form-id').value) || Date.now(); // Auto ID if new
    const newBook = {
        id,
        title: document.getElementById('form-title').value,
        author: document.getElementById('form-author').value,
        subject: document.getElementById('form-subject').value,
        isbn: document.getElementById('form-isbn').value,
        availability: document.getElementById('form-availability').checked,
        description: document.getElementById('form-description').value
    };

    const existingIndex = books.findIndex(b => b.id === id);
    if (existingIndex !== -1) {
        books[existingIndex] = newBook; // Update
    } else {
        books.push(newBook); // Add
    }

    localStorage.setItem('libraryBooks', JSON.stringify(books));
    loadBooksForAdmin();
    generateReport();
    clearForm();
    alert('Book added/updated successfully!');
}

// Admin: Clear form
function clearForm() {
    document.getElementById('book-form').reset();
}

// Admin: Generate basic report
function generateReport() {
    const total = books.length;
    const available = books.filter(b => b.availability).length;
    const borrowed = total - available;

    document.getElementById('total-books').textContent = total;
    document.getElementById('available-books').textContent = available;
    document.getElementById('borrowed-books').textContent = borrowed;
}