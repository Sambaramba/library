
const form = document.querySelector("#book-form");
const newBookButton = document.querySelector("#new-book-button");
const modal = document.querySelector("#modal");
const closeButton = document.querySelector("#close-button");
const addBookButton = document.querySelector("#add-book-button");
const cardContainer = document.querySelector("#card-container");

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
    this.ifRead = ifRead;
    this.sayIfRead = function() {
        if (typeof ifRead !== "string") {
            console.log(`${typeof ifRead} is not a string`);
            return;
        }
        if (
            ifRead.toLowerCase() === "y" || 
            ifRead.toLowerCase() === "yes") {
            return "yes";
           }
        // if (ifRead.toLowerCase().startsWith("y")) {
        // return "y";
        // }
        else if (
            ifRead.toLowerCase() === "n" || 
            ifRead.toLowerCase() === "no") {
            return "no";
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


//global variables for each book property
//get formData input for each and store in variables
//return anything?
// const authorInput = document.querySelector("#authorInput");

function getFormData(event) {
    event.preventDefault();
    const formData = new FormData(form);
    console.log(formData);
    console.log(authorInput.value);
    let author = formData.get("author");
    let title = formData.get("title");
    let pages = formData.get("pages");
    let ifRead = formData.get("ifRead");
    console.log(author);
    console.log(title);
    console.log(pages);
    console.log(ifRead);
}

form.addEventListener("submit", getFormData);

//do you us unigue id as instances name?
const book1 = new Book("Joesph Heller", "Catch22", 443, "No");

console.log(book1.author);
console.log(book1.title);
console.log(book1.pages);
console.log(book1.ifRead);
console.log(book1.sayIfRead());
console.log(book1.id);

function addBookToLibrary(author, title, pages, ifRead) {
    // let id = crypto.randomUUID();

    //Code to stop adding duplicates
    for (const element of library) {
        if (title === element.title && author === element.author) {
            console.log("book is already in library");
            // alert("book is already in library");
            return
        }
    }
    let currentBook = new Book(author, title, pages, ifRead);
    library.push(currentBook);
    //make sure authors and titles are displayed correctly
    

}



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








addBookToLibrary("Steig Larsson", "The Girl With the Dragon Tattoo", 644, "Y");

addBookToLibrary("Joesph Heller", "Catch 22", 443, "No")

addBookToLibrary("Steig Larsson", "The Girl Who Played With Fire", 576, "Y");

addBookToLibrary("Steig Larsson", "The Girl With the Dragon Tattoo", 644, "Y");

console.log(library);


//loop through library
//for each book
//create new div with .card class attached
//add input values to author,book title, no of pages, have you read the book?
//call getBookCover() to get book cover and display in first column
// display other name and values in rest of grid
//add to #main-container;



//for each book
//add card div
//append to main-container
//add each book property values to a div
// append them to the card div in order

function displayBooksOnPage(array) {

    // let authorLabel = "Author:";
    // let titleLabel = "Title:";
    // let pagesLabel = "No of pages:";
    // let ifReadLabel = "Have you read this book?";
       
    array.forEach((book) => {
        const cardDiv = document.createElement('div');
        cardDiv.classList.add("card");
        //does this link book to card?
        cardDiv.id = `${book.id}`;
        
        const authorDisplayDiv = document.createElement('div')
        authorDisplayDiv.classList.add("card-child-div");
        const authorDisplayLabel = document.createElement('span');
        authorDisplayLabel.textContent = `Author:`;
        const authorDisplayValue = document.createElement('span');
        authorDisplayValue.textContent = `${book.author}`;
        authorDisplayDiv.appendChild(authorDisplayLabel);
        authorDisplayDiv.appendChild(authorDisplayValue);
        cardDiv.appendChild(authorDisplayDiv);

        const titleDisplayDiv = document.createElement('div')
        titleDisplayDiv.classList.add("card-child-div");
        const titleDisplayLabel = document.createElement('span');
        titleDisplayLabel.textContent = "Title:";
        const titleDisplayValue = document.createElement('span');
        titleDisplayValue.textContent = `${book.title}`;
        titleDisplayDiv.appendChild(titleDisplayLabel);
        titleDisplayDiv.appendChild(titleDisplayValue);
        cardDiv.appendChild(titleDisplayDiv);

        const pagesDisplayDiv = document.createElement('div')
        pagesDisplayDiv.classList.add("card-child-div");
        const pagesDisplayLabel = document.createElement('span');
        pagesDisplayLabel.textContent = "No of pages:";
        const pagesDisplayValue = document.createElement('span');
        pagesDisplayValue.textContent = `${book.pages}`;
        pagesDisplayDiv.appendChild(pagesDisplayLabel);
        pagesDisplayDiv.appendChild(pagesDisplayValue);
        cardDiv.appendChild(pagesDisplayDiv);

        const ifReadDisplayDiv = document.createElement('div')
        ifReadDisplayDiv.classList.add("card-child-div");
        const ifReadDisplayLabel = document.createElement('span');
        ifReadDisplayLabel.textContent = "Have you read this book?";
        const ifReadDisplayValue = document.createElement('span');
        ifReadDisplayValue.textContent = `${book.ifRead}`;
        ifReadDisplayDiv.appendChild(ifReadDisplayLabel);
        ifReadDisplayDiv.appendChild(ifReadDisplayValue);
        cardDiv.appendChild(ifReadDisplayDiv);

        const changeReadStatusButton = document.createElement("button");
        changeReadStatusButton.setAttribute("type", "button");
        changeReadStatusButton.textContent = "Change Read Status";
        cardDiv.appendChild(changeReadStatusButton);

        const removeBookButton = document.createElement("button");
        removeBookButton.setAttribute("type", "button");
        removeBookButton.textContent = "Remove Book";
        cardDiv.appendChild(removeBookButton);

        cardContainer.appendChild(cardDiv);
        // console.log(book.author);
        // console.log(book.title);
        // console.log(book.pages);
        // console.log(book.ifRead);
    })

}

displayBooksOnPage(library);

// addBookButton.addEventListener("click",displayBookOnPage);


// function removeBookFromLibrary(){};

// function toogleReadStatus() {};







/*------------EXTRA STUFF-------------------*/


//function getBookCover() {}

//function Capitalise() {}

/*function makeValuesLowercase(array) {
   let lowerCaseArray = []
   for (const object of array) {
     
   }
}
*/

//SORT BOOK ALPHABETICALLY

//sort authors surnames alphabetically
//sort first name/initials
//do i keep as author or split into first/initials and last names?
// need to convert authors and titles to lowercase first
//need to loop through and modifying array
//use .toLowerCase() to convert both properties for each book to lower case
//loop through array and sort authors alphabetically
//maybe group authors together into seperate objects?
//for authors with multiple books group then sort titles alphabetically


function sortAlphabetically(array) {
    // console.log(array);
    //sort authors
    array.sort((book1, book2) =>
        book1.author.toLowerCase().localeCompare(book2.author.toLowerCase())
    );
    // console.log(array);
    //then sort book titles if author has multiple
    array.sort((a, b) => {

        if(a.author.toLowerCase().localeCompare(b.author.toLowerCase()) !== 0) {
            console.log(a.author);
            console.log(b.author);
            console.log("not the same");
            return a.author ? 1 : -1;
        }
        else if (a.title.toLowerCase().localeCompare(b.title.toLowerCase()) < 0) {
            return -1;
        }
        return 1;
    })

    console.log(array);
    // if(book1.author.toLowerCase().localCompare(book2.author.toLowerCase());
    // if(book1.author.toLowerCase() > book2.author.toLowerCase() === 0);
    // console.log(array);

};



sortAlphabetically(library);




//REMOVE DUPLICATE HELPER FUNCTION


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

// removeDuplicate(library);