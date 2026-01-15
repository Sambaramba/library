
const form = document.querySelector("#book-form");
const newBookButton = document.querySelector("#new-book-button");
//add focus on new button on page load.
newBookButton.focus();
const modal = document.querySelector("#modal");
const closeButton = document.querySelector("#close-button");
const addBookButton = document.querySelector("#add-book-button");
const cardContainer = document.querySelector("#card-container");



// let authorValue = undefined;
// let titleValue = undefined;
// let pagesValue = undefined;
// let ifReadValue = undefined;

let library = []

function Book(authorFirstName, authorLastName, title, pages, ifRead) {

    if (!new.target) {
        throw Error("You must use the 'new' keyword to call the constructor");
    }
    this.author = `${authorFirstName} ${authorLastName}`;
    this.authorFirstName = authorFirstName;
    this.authorLastName = authorLastName;
    this.title = title;
    this.pages = pages;
    //Does id stay the same?
    this.id = crypto.randomUUID();
    this.ifRead = ifRead;
    this.sayIfRead = function sayIfRead() {
        if (typeof ifRead !== "string") {
            console.log(`${typeof ifRead} is not a string`);
            return;
        }
        if (
            ifRead.toLowerCase() === "y" || 
            ifRead.toLowerCase() === "yes") {
            return "Yes";
           }
        else if (
            ifRead.toLowerCase() === "n" || 
            ifRead.toLowerCase() === "no") {
            return "No";
        }
        console.log("incorrect ifRead value");
        return "incorrect ifRead value";
        }

    this.toggleIfRead = function() {
        if(ifRead.toLowerCase() === "yes" || 
            ifRead.toLowerCase() === "y") {
            console.log("ifRead = yes")
            ifRead = "No"
            console.log(ifRead);
            return ifRead
        } else if (ifRead.toLowerCase() === "no" || 
            ifRead.toLowerCase() === "n") {
            console.log("ifRead = no")
            ifRead = "Yes";
            console.log(ifRead);
            return ifRead
        }
        else
            return "error: incorrect ifRead value";
        }
        
}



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

//return anything?
// Use capitalise function on all string variables

// function getFormData(event) {
//     event.preventDefault();
//     const formData = new FormData(form);
//     authorFirstNameValue = formData.get("author-first-name");
//     authorLastNameValue = formData.get("author-last-name");
//     titleValue = formData.get("title");
//     pagesValue = formData.get("pages");
//     // console.log(typeof pagesValue);
//     ifReadValue = formData.get("ifRead");
//     return
// }


//SORT BOOK ALPHABETICALLY

//sort authors surnames alphabetically
//if 0 sort first name
//if first names are 0 sort by title
//so if zero for last names do first name check and so on
//do i need localCompare?
//nested sorts?
function sortAlphabetically(array) {
    //sort authors
    // console.log(array.book.author);
    array.sort((a, b) =>
        // console.log(typeof a);
        a.author.toLowerCase().localeCompare(b.author.toLowerCase())
    );
    
    //then sort book titles if author has multiple
    array.sort((a, b) => {
        const authorA = a.author.toLowerCase();
        const authorB = b.author.toLowerCase();
        const titleA = a.title.toLowerCase();
        const titleB = b.title.toLowerCase();
        if(authorA.localeCompare(authorB) !== 0) {
            // console.log(a.author);
            // console.log(b.author);
            console.log("not the same");
            return authorA ? 1 : -1;
        }
        else if (titleA.localeCompare(titleB) < 0) {
            return -1;
        }
        return 1;
    });
    // console.log(library);
    return array;
    
};


function addBookToLibrary(authorFirstName, authorLastName, title, pages, ifRead) {
    
    //Capitalise author and title for display
    authorFirstName = capitaliseAllWords(authorFirstName);
    authorLastName  = capitaliseAllWords(authorLastName);
    title = capitaliseAllWords(title);
    
    
    let author = `${authorFirstName} ${authorLastName}`;

    //Code to stop adding duplicates
    for (const element of library) {
        if (title === element.title && author === element.author) {
            console.log("book is already in library");
            // alert("book is already in library");
            return "is duplicate"
        }
    }
    let currentBook = new Book( authorFirstName, authorLastName, title, pages, ifRead);
    //Display Value Correctly
    // console.log(typeof currentBook.pages);
    console.log(currentBook.author);
    currentBook.ifRead = currentBook.sayIfRead();

    library.push(currentBook);
    
    return
}




addBookToLibrary("Steig", "Larsson", "The Girl With the Dragon Tattoo", 644, "Y");

addBookToLibrary("Joesph", "Heller", "Catch 22", 443, "No", library)

addBookToLibrary("Steig", "Larsson", "The Girl Who Played With Fire", 576, "YES");

addBookToLibrary("Steig", "Larsson", "The Girl With the Dragon Tattoo", 644, "Y");

addBookToLibrary("J.r.r.", "tolkien", "the fellowship of the ring", 448, "no");

sortAlphabetically(library);


//loop through library
//for each book
//create new div with .card class attached
//add input values to author,book title, no of pages, have you read the book?
//call getBookCover() to get book cover and display in first column
// display other name and values in rest of grid
//add to #main-container;



function displayBooksOnPage(array) {
    
    // sortAlphabetically(array);

    // let authorLabel = "Author:";
    // let titleLabel = "Title:";
    // let pagesLabel = "No of pages:";
    // let ifReadLabel = "Have you read this book?";
       
    array.forEach((book) => {
        const cardDiv = document.createElement('div');
        cardDiv.classList.add("card");
        //does this link book to card?
        //yes it does
        //check its id against library and exit out if duplicate
        cardDiv.id = `id-${book.id}`;
        
        const authorDisplayDiv = document.createElement('div')
        authorDisplayDiv.classList.add("card-child-div");
        const authorDisplayLabel = document.createElement('h4');
        authorDisplayLabel.textContent = `Author:`;
        const authorDisplayValue = document.createElement('span');
        authorDisplayValue.textContent = `${book.author}`;
        // authorDisplayValue.textContent = `${book.authorFirstName}  ${book.authorLastName}`;
        authorDisplayDiv.appendChild(authorDisplayLabel);
        authorDisplayDiv.appendChild(authorDisplayValue);
        cardDiv.appendChild(authorDisplayDiv);

        const titleDisplayDiv = document.createElement('div')
        titleDisplayDiv.classList.add("card-child-div");
        const titleDisplayLabel = document.createElement('h4');
        titleDisplayLabel.textContent = "Title:";
        const titleDisplayValue = document.createElement('span');
        titleDisplayValue.textContent = `${book.title}`;
        titleDisplayDiv.appendChild(titleDisplayLabel);
        titleDisplayDiv.appendChild(titleDisplayValue);
        cardDiv.appendChild(titleDisplayDiv);

        const pagesDisplayDiv = document.createElement('div')
        pagesDisplayDiv.classList.add("card-child-div");
        const pagesDisplayLabel = document.createElement('h4');
        pagesDisplayLabel.textContent = "No of pages:";
        const pagesDisplayValue = document.createElement('span');
        pagesDisplayValue.textContent = `${book.pages}`;
        pagesDisplayDiv.appendChild(pagesDisplayLabel);
        pagesDisplayDiv.appendChild(pagesDisplayValue);
        cardDiv.appendChild(pagesDisplayDiv);

        const ifReadDisplayDiv = document.createElement('div')
        ifReadDisplayDiv.classList.add("card-child-div");
        const ifReadDisplayLabel = document.createElement('h4');
        ifReadDisplayLabel.textContent = "Have you read this book?";
        const ifReadDisplayValue = document.createElement('span');
        ifReadDisplayValue.textContent = `${book.ifRead}`;
        ifReadDisplayDiv.appendChild(ifReadDisplayLabel);
        ifReadDisplayDiv.appendChild(ifReadDisplayValue);
        cardDiv.appendChild(ifReadDisplayDiv);

        const changeReadStatusButton = document.createElement("button");
        changeReadStatusButton.setAttribute("type", "button");
        changeReadStatusButton.classList.add(`id-${book.id}`);
        changeReadStatusButton.textContent = "Change Read Status";
        changeReadStatusButton.addEventListener("click", changeIfReadBook);
        cardDiv.appendChild(changeReadStatusButton);

        const removeBookButton = document.createElement("button");
        removeBookButton.setAttribute("type", "button");
        removeBookButton.classList.add(`id-${book.id}`);
        removeBookButton.addEventListener("click", removeBook, {once: true});
        removeBookButton.textContent = "Remove Book";
        cardDiv.appendChild(removeBookButton);

        cardContainer.appendChild(cardDiv);
    })

}


let authorFirstNameInput = document.querySelector("#author-first-name");
let authorLastNameInput = document.querySelector("#author-last-name");
let bookTitleInput = document.querySelector("#title-input");
let pagesInput = document.querySelector("#pages-input");

let authorFirstNameSpan = document.querySelector("#author-first-name-span");
let authorLastNameSpan = document.querySelector("#author-last-name-span");
let bookTitleSpan = document.querySelector("#book-title-span");
bookTitleSpan.style.display = "none";
authorFirstNameSpan.style.display = "none";
authorLastNameSpan.style.display = "none";


displayBooksOnPage(library);

//dont think both variables ending in input and value
//do i add form data code into function with the checklength func as helper?
form.addEventListener("submit", (event) => {
    event.preventDefault();
    console.log(event);
    const formData = new FormData(form);
    // let authorFirstNameValue = formData.get("author-first-name");
    // let authorLastNameValue = formData.get("author-last-name");
    // let titleValue = formData.get("title");
    // let pagesValue = formData.get("pages");
    let authorFirstNameValue = authorFirstNameInput.value;
    let authorLastNameValue = authorLastNameInput.value;
    let titleValue = bookTitleInput.value;
    let pagesValue = formData.get("pages");
    let ifReadValue = formData.get("if-read");
    console.log(authorFirstNameInput.value);
    console.log(authorLastNameInput.value);
    console.log(bookTitleInput.value);
    console.log(pagesInput.value);

    console.log(authorFirstNameInput.getAttribute("title"));
    if (checkInputWordLengths(authorFirstNameInput.value) === false ||
        checkInputWordLengths(authorLastNameInput.value) === false ||
        checkInputWordLengths(bookTitleInput.value) === false) {
            console.log("maximum word length is 28");
            // let invalidMessageSpan = document.createElement("span");
            // invalidMessageSpan.addClassList("invalid-input");
            // invalidMessageSpan.textContent = "Maximum word length is 28 characters!";
            // <span class="invalid-input">Maximum word length is 28 characters!</span>
            return;
        };
    // console.log(authorFirstNameValue);
    // console.log(authorLastNameValue);
    // console.log(titleValue);
    // console.log(pagesValue);
    // console.log(ifReadValue);
    //need to exit out if book already in library;
    //need to remove all displayed books or sort and add new book
    //need to clear form inputs.
    cardContainer.innerHTML = "";
    // addBookToLibrary( authorFirstNameValue, authorLastNameValue, titleValue, pagesValue, ifReadValue);
    addBookToLibrary( authorFirstNameInput.value, authorLastNameInput.value, bookTitleInput.value, pagesInput.value, ifReadValue);
    form.reset();
    sortAlphabetically(library);
    displayBooksOnPage(library);
    modal.close();
    openCheck(modal);
});

//add event listener to all remove book buttons
//convert to array
//find how to get unique id from book on page
//check related id with all books in library
//when got match remove
//think .filter would be best
//then clear page,sort and display library on page

let toggleIfReadButtons = document.querySelectorAll(".card button:first-of-type");

let removeBookButtons = document.querySelectorAll(".card button:last-of-type");
const bookCards = document.querySelectorAll(".card");
// console.log(bookCards);



function removeBook(event){

    event.stopPropagation();
    let target = event.target;
    
    let bookId = target.getAttribute("class")
    //clean start so matches id property in prototype
    let cleanedBookId = bookId.slice(3);
    
    //match with book from library and remove
    library = library.filter((book) => book.id !== cleanedBookId);
    
    //find card id for book and remove
    let bookToRemove = document.getElementById(bookId);
    bookToRemove.remove();

    return

};

//need to link the ifRead span textContent to books ifRead property value
function changeIfReadBook(event) {
    console.log(event);
    event.stopPropagation();
    let target = event.target;
    
    //clean start so matches id property in prototype
    let bookId = target.getAttribute("class");
    let cleanedBookId = bookId.slice(3);
    
    let ifReadValue = document.querySelector(`#${bookId} > div:last-of-type > span:last-child`);
    for (let book of library) {
        if(book.id === cleanedBookId) {
            ifReadValue.textContent = book.toggleIfRead();
            console.log("We have a match");
        }
    }
};







/*------------EXTRA STUFF-------------------*/


//function getBookCover() {}

//do capitalise when adding book to library or in get form data
//that way can do on author and title string values in their variables
//can do in form data func?

//do i add a title capitalise func to just capitalise first word?

function capitaliseAllWords(string) {
    if(typeof string !== "string") {
        return "not a string"
    }
    if(string.length === 1) {
        return string.toUpperCase();
    }

    let wordsArray = string.split(" ");
    let sortedArray = [];
    for (let word of wordsArray) {
        if(word.match(/^(\w\.)+/)) {
            // console.log(`${word} has multiple dots`);
            word = word.toUpperCase();
            sortedArray.push(word);
        }
        else {
            // console.log(`${word} doesn't contain multiple dots`);
            let firstLetter = word.slice(0,1).toUpperCase();
            let restOfWord = word.slice(1).toLowerCase();
            let capitalisedWord = firstLetter + restOfWord;
            word = capitalisedWord;
            sortedArray.push(word);
        }

    }
    sortedArray = sortedArray.join(" ");
    console.log(`capitilise all words output is: ${sortedArray}`)
    return sortedArray
}

capitaliseAllWords("J.r.R. tolkein.");
capitaliseAllWords("the girl who played with fire");



/*----Form Validation helper funcs----*/


//.change parameter to array/all text input variables
//make into array if not and loop through
//Do i just add variables and check each seperately then add the span if true?
//for each input split and check if every word is below
//if not add span element with message to the input
//look at addBooksToLibrary to work out how to connect value to the html element

//want array of values for validation but for input events want single variable

//to add span would need input element as parameter and use input.value to check input
//then you can add the span to that inputs as a sibling?
//i have changed inputValue parameter to input
// i have then refactored code in func to match

//why is undefined if just add input without input.value for author and title?
function checkInputWordLengths(inputValue) {
    // console.log(input.textContent);
    // let inputValue = input.value;
    /*use split and then every with word length < 28*/
    // console.log(inputValue);
    const wordsArray = inputValue.split(" ");
    // console.log(wordsArray);
    const isBelowMaxWordLength = (currentWord) => currentWord.length < 29;

    
    if (wordsArray.every(isBelowMaxWordLength)) {
        // console.log(true);
        return true
    }
    // console.log(false);
    // let invalidMessageSpan = document.createElement("span");
        // invalidMessageSpan.addClassList("invalid-input");
        // invalidMessageSpan.textContent = "Maximum word length is 28 characters!";
        // input.insertAdjacentElement('afterend', invalidMessageSpan)
            // <span class="invalid-input">Maximum word length is 28 characters!</span>
     return false;
}

// checkInputWordLengths("ddddddddddddddddddd ddd ddd dddddddddddddddddddddddddddddddddddddddddd");
// checkInputWordLengths("ssss sdfdfsdfd sdfdsfdsf sdfdsfs");
// checkInputWordLengths(authorFirstNameInput);


//function change display value to none when inputs contain 28+ word
//so want to check length on input event firing
//if an input contains 28+ word change to display:flex? or inline?
//otherwise display:none
//so add to inputs but have property of display: none;
authorFirstNameInput.addEventListener("input", (event) => {

    if (checkInputWordLengths(authorFirstNameInput.value) === false) {
        console.log(false);
        authorFirstNameSpan.style.display = "inline";
        authorFirstNameInput.style.borderColor = "red";
    }
    else {
        authorFirstNameSpan.style.display = "none"
        authorFirstNameInput.style.borderColor = "blue"
    };

    if (!authorFirstNameInput.value) {
        authorFirstNameInput.style.borderColor = "black";
    }
})

authorLastNameInput.addEventListener("input", (event) => {

    if (checkInputWordLengths(authorLastNameInput.value) === false) {
        console.log(false);
        authorLastNameSpan.style.display = "inline";
        authorLastNameInput.style.borderColor = "red";
    }
    else {
        authorLastNameSpan.style.display = "none"
        authorLastNameInput.style.borderColor = "blue"
    };

    if (!authorLastNameInput.value) {
        authorLastNameInput.style.borderColor = "black";
    }
})

bookTitleInput.addEventListener("input", (event) => {

    if (checkInputWordLengths(bookTitleInput.value) === false) {
        console.log(false);
        bookTitleSpan.style.display = "inline";
        bookTitleInput.style.borderColor = "red";
    }
    else {
        bookTitleSpan.style.display = "none"
        bookTitleInput.style.borderColor = "blue"
    };

    if (!bookTitleInput.value) {
        bookTitleInput.style.borderColor = "black";
    }
})


// let textInputs = document.querySelectorAll("input[type=text]");
// textInputs.forEach(input => {
//     input.addEventListener("input", (event) => {
//         console.log(input.value);
//             displayMaxWordLengthError(input);
//         }
//     )
// })

//  function displayMaxWordLengthError(textInput) {
//     //  textInputs.forEach((textInput) => {
//     console.log(textInput.id);
//     console.log(textInput.value);
//     // if(checkInputWordLengths(textInput.value) === false) {
//     //             console.log(textInput.value);
//     //     }

//     if (checkInputWordLengths(textInput.value) === false) {
//     console.log(false);
//     authorFirstNameSpan.style.display = "inline";
//     authorFirstNameInput.style.borderColor = "red";
//     }
//     else {
//         // authorFirstNameSpan.style.display = "none"
//         textInput.style.borderColor = "blue"
//     };

//     if (!textInput.value) {
//         textInput.style.borderColor = "black";
//     }
// }


/*-----------UNUSED CODE ---------------------*/

// function capitaliseFirstWord(string) {
//     if(typeof string !== "string") {
//         // console.log("not a string");
//         return "not a string"
//     }
//     if(string.length === 1) {
//         return string.toUpperCase();
//     }
//     let firstLetter = string.slice(0,1).toUpperCase();
//     let restOfWord = string.slice(1).toLowerCase();
//     let capitalisedWord = firstLetter + restOfWord;
//     console.log(`capitalise first word output is: ${capitalisedWord}`);
//     return capitalisedWord;
// }

// capitaliseFirstWord("the girl who played with fire");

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