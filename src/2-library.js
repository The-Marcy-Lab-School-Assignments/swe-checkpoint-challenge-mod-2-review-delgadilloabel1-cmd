// Problem 2: Composition - Library and Book
// Implement your Book and Library classes below

class Book {
  isAvailable = true;
  constructor(title, author, isbn) {
    this.title = title;
    this.author = author;
    this.isbn = isbn;
  }
}

class Library {
  #books = [];
  #checkedOut = [];
  constructor(name) {
    this.name = name;
  }

  get books() {
    return [...this.#books];
  }
  get checkedOut() {
    return [...this.#checkedOut];
  }
  addBook(book) {
    this.#books.push(book);
  }
  checkoutBook(title) {
    const novel = this.#books.findIndex((book) => book.title === title);
    if (novel !== -1) {
      const removeNovel = this.#books.splice(novel, 1)[0];
      this.#checkedOut.push(removeNovel);
      removeNovel.isAvailable = false;
      return true;
    }
    return false;
  }
  returnBook(title) {
    const novel = this.#checkedOut.findIndex((book) => book.title === title);
    if (novel !== -1) {
      const removedNovel = this.#checkedOut.splice(novel, 1)[0];
      this.#books.push(removedNovel);
      removedNovel.isAvailable = true;
      return true;
    }
    return false;
  }
}

module.exports = { Book, Library };
