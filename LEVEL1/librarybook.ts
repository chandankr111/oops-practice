class Book {
    public title: string;
    public author: string;
    public isbn: string;
    public isAvailable: boolean;

    constructor(title: string, author: string, isbn: string) {
        this.title = title;
        this.author = author;
        this.isbn = isbn;
        // Default state: A new book is always available
        this.isAvailable = true; 
    }

    borrowBook(): void {
        if (this.isAvailable === true) {
            this.isAvailable = false;
            console.log(`You have borrowed "${this.title}".`);
        } else {
            console.log(`Sorry, "${this.title}" is currently unavailable.`);
        }
    }

    returnBook(): void {
        this.isAvailable = true;
        console.log(`You have returned "${this.title}". Thank you!`);
    }
}

// --- Usage Example ---

const myBook = new Book("The Hobbit", "J.R.R. Tolkien", "978-0547928227");

// 1. Borrowing the book successfully
myBook.borrowBook(); 
// Output: You have borrowed "The Hobbit".

// 2. Trying to borrow it again (should fail)
myBook.borrowBook(); 
// Output: Sorry, "The Hobbit" is currently unavailable.

// 3. Returning the book
myBook.returnBook(); 
// Output: You have returned "The Hobbit". Thank you!

// 4. Checking status (Optional)
console.log(`Is book available? ${myBook.isAvailable}`); 
// Output: true