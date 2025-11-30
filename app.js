const library = []

function Book(author, title, pages, ifRead) {

    if (!new.target) {
        throw Error("You must use the 'new' keyword to call the constructor");
    }
    this.author = author;
    this.title = title;
    this.pages = pages;
    //Does id stay the same?
    this.id = crypto.randomUUID();
    this.sayIfRead = function() {
        if (
            ifRead.toLowerCase() === "y" || 
            ifRead.toLowerCase() === "yes") {
            return "y";
           }
        else if (
            ifRead.toLowerCase() === "n" || 
            ifRead.toLowerCase() === "no") {
            return "n";
        }
        console.log("incorrect ifRead value");
        return "incorrect ifRead value";
        }

    // this.toggleIfRead = function(this.sayIfRead(ifRead)) {

    //     }
}

//do you us unigue id as instances name?
let book1 = new Book("Joesph Heller", "Catch22", 443, "y");

console.log(book1.author);
console.log(book1.title);
console.log(book1.pages);
console.log(book1.sayIfRead());
console.log(book1.id);
console.log(book1.id);

function addBookToLibrary() {

}