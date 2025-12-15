
// Base Class For a Library System 

class LibraryItem {
  constructor(title, id) {
    this.title = title;
    this.id = id;
    this.isAvailable = true;
  }

  checkOut() {
    if (this.isAvailable) {
      this.isAvailable = false;
      console.log(`${this.title} has been checked out.`);
    } else {
      console.log(`${this.title} is currently unavailable.`);
    }
  }

  returnItem() {
    this.isAvailable = true;
    console.log(`${this.title} has been returned.`);
  }
}

// Child Classes
// Book Class
class Book extends LibraryItem {
  constructor(title, id, author, genre) {
    super(title, id);
    this.author = author;
    this.genre = genre;
  }
}

// DVD Class 

class DVD extends LibraryItem {
  constructor(title, id, director, duration) {
    super(title, id);
    this.director = director;
    this.duration = duration; // in minutes
  }
}

// Magazine Class

class Magazine extends LibraryItem {
  constructor(title, id, issueNumber, publisher) {
    super(title, id);
    this.issueNumber = issueNumber;
    this.publisher = publisher;
  }
}

// Objects

const book1 = new Book("The Alchemist", 1, "Paulo Coelho", "Fiction");
const dvd1 = new DVD("Inception", 2, "Christopher Nolan", 148);
const magazine1 = new Magazine("National Geographic", 3, 202, "NatGeo");

// Test Inheritance & Methods 

// Test shared methods
book1.checkOut();
dvd1.checkOut();
magazine1.returnItem();

// Test unique properties
console.log(book1.author);        // Paulo Coelho
console.log(dvd1.director);       // Christopher Nolan
console.log(magazine1.issueNumber); // 202

// Test availability
console.log(book1.isAvailable); // false
book1.returnItem();
console.log(book1.isAvailable); // true
