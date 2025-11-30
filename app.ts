interface Book {
    id: number;
    author: string;
    title: string;
    category: string;
  }
  
  const categories: string[] = ['Фантастика', 'Детектив', 'Роман', 'Научная литература'];
  
  let books: Book[] = [];
  let currentId = 0;
  let selectedCategory: string | null = null;
  let editBookId: number | null = null;
  
  const categoryListEl = document.getElementById('category-list') as HTMLUListElement;
  const booksListEl = document.getElementById('books-list') as HTMLUListElement;
  const categorySelectEl = document.getElementById('category-select') as HTMLSelectElement;
  const bookFormEl = document.getElementById('book-form') as HTMLFormElement;
  const authorInput = document.getElementById('author') as HTMLInputElement;
  const titleInput = document.getElementById('title') as HTMLInputElement;
  
  categories.forEach(cat => {
    const li = document.createElement('li');
    li.textContent = cat;
    li.style.cursor = 'pointer';
    li.onclick = () => {
      selectedCategory = cat;
      renderBooks();
    };
    categoryListEl.appendChild(li);
  
    const option = document.createElement('option');
    option.value = cat;
    option.textContent = cat;
    categorySelectEl.appendChild(option);
  });
  
  function renderBooks() {
    booksListEl.innerHTML = '';
  
    if (!selectedCategory) return;
  
    const filteredBooks = books.filter(b => b.category === selectedCategory);
    filteredBooks.forEach(book => {
      const li = document.createElement('li');
      li.textContent = `${book.author} - "${book.title}"`;
  
      const editBtn = document.createElement('button');
      editBtn.textContent = 'Редактировать';
      editBtn.onclick = () => editBook(book.id);
      li.appendChild(editBtn);
  
      const deleteBtn = document.createElement('button');
      deleteBtn.textContent = 'Удалить';
      deleteBtn.onclick = () => deleteBook(book.id);
      li.appendChild(deleteBtn);
  
      booksListEl.appendChild(li);
    });
  }
  
  bookFormEl.onsubmit = (e) => {
    e.preventDefault();
  
    const author = authorInput.value.trim();
    const title = titleInput.value.trim();
    const category = categorySelectEl.value;
  
    if (author === '' || title === '') return;
  
    if (editBookId !== null) {
    
      const book = books.find(b => b.id === editBookId);
      if (book) {
        book.author = author;
        book.title = title;
        book.category = category;
      }
      editBookId = null;
    } else {
      
      currentId++;
      books.push({ id: currentId, author, title, category });
    }
  
    
    authorInput.value = '';
    titleInput.value = '';
  
    
    if (selectedCategory === category) {
      renderBooks();
    }
  };
  
 
  function editBook(id: number) {
    const book = books.find(b => b.id === id);
    if (book) {
      authorInput.value = book.author;
      titleInput.value = book.title;
      categorySelectEl.value = book.category;
      editBookId = id;
    }
  }
  
  function deleteBook(id: number) {
    books = books.filter(b => b.id !== id);
    renderBooks();
  }