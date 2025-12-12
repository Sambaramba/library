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
        if (typeof ifRead !== "string") {
            console.log(`${typeof ifRead} is not a string`);
            return;
        }
        if (
            ifRead.toLowerCase() === "y" || 
            ifRead.toLowerCase() === "yes") {
            return "y";
           }
        // if (ifRead.toLowerCase().startsWith("y")) {
        // return "y";
        // }
        else if (
            ifRead.toLowerCase() === "n" || 
            ifRead.toLowerCase() === "no") {
            return "n";
        }
        // else if (
        //     ifRead.toLowerCase().startsWith("n")) {
        //     return "n";
        // }
        console.log("incorrect ifRead value");
        return "incorrect ifRead value";
        }

    // this.toggleIfRead = function(this.sayIfRead(ifRead)) {

    //     }
}

//do you us unigue id as instances name?
const book1 = new Book("Joesph Heller", "Catch22", 443, "No");

console.log(book1.author);
console.log(book1.title);
console.log(book1.pages);
console.log(book1.sayIfRead());
console.log(book1.id);
console.log(book1.id);

function addBookToLibrary(author, title, pages, ifRead) {
    // let id = crypto.randomUUID();
    let currentBook = new Book(author, title, pages, ifRead);
    library.push(currentBook);
    //make sure authors and titles are displayed correctly

}
//sort authors surnames alphabetically
//sort first name/initials
//do i keep as author or split into first/initials and last names?
// function sortAlphabetically(array) {
    // need to convert authors and titles to lowercase first
    //need to loop through and modifying array
    //use .toLowerCase() to convert both properties for each book to lower case
    // const modifiedArray = array.map(function(book) {
    //     console.log(book.author);
    // })
    // console.log(modifiedArray);
    // array.sort((book1, book2) => { book1.author - book2.author ? book1.author : book2.author});
    // console.log(array);
    //loop through array and sort authors alphabetically
    //maybe group authors together into seperate objects?
    //for authors with multiple books group then sort titles alphabetically

// }

//put authors into groups/sets
//check for duplicate titles for each author and remove
//sort alphabetically;
//loop through library and for each book put in new object/array,copy and compare with object.keys?
// function removeDuplicate(array) {
    // let lastBook = library.slice(-1);
    // let penultimateBook = library.slice(-2, -1);
    //cant acces .title  property as var is a reference not a copy
    // console.log(lastBook);
    // console.log(penultimateBook)
    // if (lastBook === penultimateBook) {
    //     console.log("this is a duplicate");
    //     return "this is a duplicate";
    // }

    

    // cleanedArray.has(book) ;

    // for (let i = 0; i < array.length; i++) {
    //     let currentBook = array[i];
    //     console.log(currentBook);
    // }

    // const duplicates = library.filter((book,index,self) => {
    //     if (index === self[i])
    // });
//   const checkForDuplicates = new Set();
//   const cleanedArray = array.filter(book => {
//         const duplicate = checkForDuplicates.has(book.title);
//         checkForDuplicates.add(book.title);
//         return !duplicate;
//     });

//     console.log(cleanedArray);
    

// }

const newBookButton = document.querySelector("#new-book-button");
const modal = document.querySelector("#modal");
const closeButton = document.querySelector("#close-button");
const addBookButton = document.querySelector("#add-book-button")

//add focus on new button on page load.
newBookButton.focus();

function openCheck(modal) {
  if (modal.open) {
    console.log("modal open");
  } else {
    console.log("modal closed");
  }
}

newBookButton.addEventListener("click", () => {
    modal.showModal();
    openCheck(modal);
})

newBookButton.addEventListener("keydown", (event) => {
    console.log(event.key);
    if(event.key === "Enter" && newBookButton.focus()) {
        modal.showModal();
        openCheck(modal);
    }
})


closeButton.addEventListener("click", () => {
    modal.close();
    openCheck(modal);
})

closeButton.addEventListener("keydown", (event) => {
    console.log(event.key);
    if(event.key === "Escape" ||
        (event.key ==="Enter" && closeButton.focus())
    ) {
    modal.close();
    openCheck(modal);
    }
})

// addBookButton.addEventListener("click",(event) => {

// });





addBookToLibrary("Joesph Heller", "Catch22", 443, "No")
// console.log(library);
// removeDuplicate(library);

addBookToLibrary("Steig Larsson", "The Girl With the Dragon Tattoo", 644, "Y");
// console.log(library);
// removeDuplicate(library);

addBookToLibrary("Steig Larsson", "The Girl With the Dragon Tattoo", 644, "Y");
// console.log(library);

// sortAlphabetically(library);

// removeDuplicate(library);

// function displayBookOnPage() {

//     library.forEach()

// }


