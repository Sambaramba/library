
const form = document.querySelector("#book-form");
const newBookButton = document.querySelector("#new-book-button");
//add focus on new button on page load.
newBookButton.focus();
const modal = document.querySelector("#modal");
const closeButton = document.querySelector("#close-button");
const addBookButton = document.querySelector("#add-book-button");
const cardContainer = document.querySelector("#card-container");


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
            ifRead = "No"
            return ifRead
        } else if (ifRead.toLowerCase() === "no" || 
            ifRead.toLowerCase() === "n") {
            ifRead = "Yes";
            return ifRead
        }
        else
            return "error: incorrect ifRead value";
        }
        
}



function openCheck(modal) {
  if (modal.open) {
    // console.log("modal open");
  } else {
    // console.log("modal closed");
  }
}

newBookButton.addEventListener("click", () => {
    modal.showModal();
    openCheck(modal);
})

newBookButton.addEventListener("keydown", (event) => {
    // console.log(event.key);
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
    // console.log(event.key);
    if(event.key === "Escape" ||
        (event.key ==="Enter" && closeButton.focus())
    ) {
    modal.close();
    openCheck(modal);
    }
})


//SORT BOOK ALPHABETICALLY

//clean values first
//sort authors surnames alphabetically
//if 0 sort first name
//if first names are 0 sort by title
//so if zero for last names do first name check and so on
//do i need localCompare?
//nested sorts?
//map mutates library so author is perma changed
//also now the sort alphabetically doesn't work



function cleanString(string) {

    if(typeof string !== "string") {
        console.log(`${string} is not a string`);
        return;
    }
    console.log(string);
    let characterToRemove = /[^A-Za-z0-9\s]/g;
    let cleanedString = string.replace(characterToRemove, "").toLowerCase();
    console.log(cleanedString);
    return cleanedString;
}
cleanString("GoBbledygook iS-not-goOd");

// let cleanedArrayOfObjects = []
// cleanedArrayOfObjects = cleanWordForSorting(library);
// console.log(library);

//might be better to clean the string for each relevant property value and save in var

function sortAlphabetically(arrayOfObjects) {
    //sort authors
    // console.log(array.book.author);
    // let cleanedArrayOfObjects = cleanWordForSorting(arrayOfObjects);
    // console.log(cleanedArrayOfObjects);
    
    // console.log(arrayOfObjects);
    // arrayOfObjects.sort((a, b) =>
        // console.log(typeof a);
    //     a.author.toLowerCase().localeCompare(b.author.toLowerCase())
    // );
    // cleanedArrayOfObjects.forEach((object) => {
    //     console.log(object);
    // })
    
    //then sort book titles if author has multiple
    arrayOfObjects.sort((a, b) => {
        const firstNameA = cleanString(a.authorFirstName);
        const firstNameB = cleanString(b.authorFirstName);
        const lastNameA = cleanString(a.authorLastName);
        const lastNameB = cleanString(b.authorLastName);
        const titleA = cleanString(a.title);
        const titleB = cleanString(b.title);
        if(lastNameA < lastNameB) {

            return -1
        }
        if (lastNameA > lastNameB) {
            return 1;
        }
        return 0;
    });
    console.log(arrayOfObjects);
    // console.log(library);
    //if i return cleaned array of objects it could cause issues with first and last names and title when displaying
    return arrayOfObjects;
    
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
    // console.log(currentBook.author);
    currentBook.ifRead = currentBook.sayIfRead();

    library.push(currentBook);
    
    return
}




addBookToLibrary("Steig", "Larsson", "The Girl With the Dragon Tattoo", 644, "Y");

addBookToLibrary("Joesph", "Heller", "Catch 22", 443, "No", library)

addBookToLibrary("Steig", "Larsson", "The Girl Who Played With Fire", 576, "YES");

addBookToLibrary("Steig", "Larsson", "The Girl With the Dragon Tattoo", 644, "Y");

addBookToLibrary("J.r.r.", "tolkien", "the fellowship of the ring", 448, "no");


// cleanWordForSorting(library);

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
    let authorFirstNameValue = formData.get("author-first-name");
    let authorLastNameValue = formData.get("author-last-name");
    let titleValue = formData.get("title");
    let pagesValue = formData.get("pages");
    let ifReadValue = formData.get("if-read");
    // let authorFirstNameValue = authorFirstNameInput.value;
    // let authorLastNameValue = authorLastNameInput.value;
    // let titleValue = bookTitleInput.value;

    console.log(authorFirstNameInput.getAttribute("title"));
    if (checkInputWordLengths(authorFirstNameValue) === false ||
        checkInputWordLengths(authorLastNameValue) === false ||
        checkInputWordLengths(titleValue) === false) {
            console.log("maximum word length is 28");
            alert(authorFirstNameInput.getAttribute("title"));
            return;
        };
    cardContainer.innerHTML = "";
    // addBookToLibrary( authorFirstNameValue, authorLastNameValue, titleValue, pagesValue, ifReadValue);
    addBookToLibrary(authorFirstNameValue, authorLastNameValue, titleValue, pagesValue, ifReadValue);
    form.reset();
    sortAlphabetically(library);
    displayBooksOnPage(library);
    modal.close();
    openCheck(modal);
});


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
    // console.log(`capitilise all words output is: ${sortedArray}`)
    return sortedArray
}

capitaliseAllWords("J.r.R. tolkein.");
capitaliseAllWords("the girl who played with fire");



/*----Form Validation helper funcs----*/


//why is undefined if just add input without input.value for author and title?
function checkInputWordLengths(inputValue) {

    const wordsArray = inputValue.split(" ");
    // console.log(wordsArray);
    const isBelowMaxWordLength = (currentWord) => currentWord.length < 29;

    
    if (wordsArray.every(isBelowMaxWordLength)) {
        // console.log(true);
        return true
    }
    
     return false;
}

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





/*-----------UNUSED CODE ---------------------*/

// function cleanWordForSorting(arrayOfObjects) {
//     //create new array of objects with property values only containing letters and numbers
//     let characterToRemove = /[^A-Za-z0-9\s]/g;

//     let cleanedArrayOfObjects = arrayOfObjects.map((object) => {
//         let cleanedFirstName = object.authorFirstName.replace(characterToRemove, "");
//         let cleanedLastName = object.authorLastName.replace(characterToRemove, "");
//         let cleanedTitle = object.title.replace(characterToRemove, "");
//         console.log(cleanedFirstName);
//         console.log(cleanedLastName);
//         console.log(cleanedTitle);

//         return {
//             ...object,
//             authorFirstName: cleanedFirstName,
//             authorLastName: cleanedLastName,
//             title: cleanedTitle
//         }
//     })
//     return cleanedArrayOfObjects;
// }

//--------code taken out of clean word func-------------//

// console.log(Object.keys(object));
            // for (const property in object) {
            // console.log(object[property]);
            //act on string property values
            //remove all characters except letters and numbers?
            //replace it property value with cleaned value in new array of objects
            // if(property === "authorFirstName" ||
            //    property === "authorLastName" ||
            //    property === "title") {
                    // if(typeof object[property] === "string") {
                        // console.log(object[property]);
                        
                        // let cleanedWord = object[property].replace(characterToRemove, "");
                        // console.log(cleanedWord);
                        // console.log("blah blah blah");
                        // return cleanedWord;
                        // object[property] = cleanedWord;
                        // console.log(object[property]);
                    // }
            // console.log(object[property]);
            // console.log(typeof object[property]);
            
            // }
                        // return object;
        //    }

//------------------------------------------------------//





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


// console.log(false);
    // let invalidMessageSpan = document.createElement("span");
        // invalidMessageSpan.addClassList("invalid-input");
        // invalidMessageSpan.textContent = "Maximum word length is 28 characters!";
        // input.insertAdjacentElement('afterend', invalidMessageSpan)
            // <span class="invalid-input">Maximum word length is 28 characters!</span>