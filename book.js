
const book = {
    bookArray: [
        {
            id_book: 1,
            name: "Harry Potter",
            author: "J.K. Rowling",
            isbn: "9780747532699"
        },
        {
            id_book: 2,
            name: "Tuntematon sotilas",
            author: "Väinö Linna",
            isbn: "9789510438202"
        },
        {
            id_book: 3,
            name: "Seitsemän veljestä",
            author: "Aleksis Kivi",
            isbn: "9789510438202"
        }
    ],

    getAllBooks: function() {
        console.log(this.bookArray);
    },

    getOneBook: function(x) {
        console.log(this.bookArray[x]);
    },

    addBook: function(id_book, name, author, isbn) {
        this.bookArray.push({
            id_book: id_book,
            name: name,
            author: author,
            isbn: isbn
        });
    }
};

// Testataan metodeja
book.getOneBook(0);

book.addBook(4, "Kalevala", "Elias Lönnrot", "9789510438202");

book.getAllBooks();
