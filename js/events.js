const btnMenu = document.querySelector("#btn-menu");
const btnMenuRoll = document.querySelector("#btn-menu-roll");
const nav = document.querySelector("nav");

const inputTitle = document.querySelector("#form-book-title");
const inputAuthor = document.querySelector("#form-book-author");
const selectGenre = document.querySelector("#form-genre");
const inputPageCount = document.querySelector("#form-page-count");
const selectStatus = document.querySelector("#form-status");
const formAddBook = document.querySelector("#form-add-book");

const filterSelectGenre = document.querySelector("#filter-genre");
const filterSelectStatus = document.querySelector('#filter-status');
const filterInputSearch = document.querySelector('#filter-search');

const bookList = document.querySelector("#my-books-list");
const bookListBtn = document.querySelector("#book-menu-btn")
const statusPopupSaveBtn = document.querySelector("#save-popup");
const statusPopupCloseBtn = document.querySelector("#close-popup");
const statusPopup = document.querySelector("#status-popup");

const editDialog = document.querySelector('#edit-book-dialog');
const editDialogSaveBtn = document.querySelector('#save-edit-book');
const editDialogCloseBtn = document.querySelector('#close-edit-book');


//IMPORT

import { validForm, validInput, validSelect, validPageCount, validationChecks } from "./validation.js";
import { createBook, addBook, library } from "./books.js"
import { renderBooks, showBkMenu, eventBkMenuBtn, saveStatusPopup, closeStatusPopup, clearStatusPopup, saveEditDrawer, closeEditDialog, clearEditDialog } from "./ui.js";
import { saveLibrary } from "./storage.js";

// MENU BTN EVENTS

btnMenu.addEventListener("click", openMenu);

function openMenu() {
    const toggle = nav.classList.toggle('menu-open');
    btnMenu.setAttribute("aria-expanded", String(toggle));
}

nav.addEventListener("click", menuEvent);

function menuEvent(event) {
    const eventNav = event.target.closest("a");
    if(eventNav === null || !nav.contains(eventNav)) {
        return;
    }
    nav.classList.remove('menu-open');
    btnMenu.setAttribute("aria-expanded", "false");
}

btnMenuRoll.addEventListener("click", menuRoll);

function menuRoll() {
    const toggle = nav.classList.toggle('menu-collapsed');
    btnMenuRoll.setAttribute("aria-pressed", String(toggle));
    btnMenuRoll.setAttribute("title", String(toggle ? "Rozwiń menu" : "Zwiń menu"));
}

//ADD BOOK EVENTS

inputTitle.addEventListener("blur", function handleBlur() {
  validationChecks.title = true;
  validInput(inputTitle, 3);
});

inputTitle.addEventListener("input", function handleInput() {
  if (!validationChecks.title) {
    return;
  }
  validInput(inputTitle, 3);
});

inputAuthor.addEventListener("blur", function handleBlur() {
  validationChecks.author = true;
  validInput(inputAuthor, 3);
});

inputAuthor.addEventListener("input", function handleInput() {
  if (!validationChecks.author) {
    return;
  }
  validInput(inputAuthor, 3);
});

selectGenre.addEventListener("change", function handleChange() {
  if (!validationChecks.genre) {
    return;
  }
  validSelect(selectGenre);
});

selectGenre.addEventListener("blur", function handleBlur() {
  validationChecks.genre = true;
  validSelect(selectGenre);
});

inputPageCount.addEventListener("blur", function handleBlur() {
  validationChecks.pageCount = true;
  validPageCount(inputPageCount);
});

inputPageCount.addEventListener("input", function handleInput() {
  if (!validationChecks.pageCount) {
    return;
  }
  validPageCount(inputPageCount);
});

selectStatus.addEventListener("change", function handleChange() {
  if (!validationChecks.status) {
    return;
  }
  validSelect(selectStatus);
});

selectStatus.addEventListener("blur", function handleBlur() {
  validationChecks.status = true;
  validSelect(selectStatus);
});

formAddBook.addEventListener("submit", (event) => validForm(event, handleBook));

function handleBook(object){
    const book = createBook(object);
    addBook(book);
    renderBooks();
    saveLibrary();
}

// FILTER MY BOOKS

filterSelectGenre.addEventListener("change", renderBooks);

filterSelectStatus.addEventListener("change", renderBooks);

filterInputSearch.addEventListener("input", renderBooks);

// MENU MY BOOKS

bookList.addEventListener("click", (event) => showBkMenu(event));

bookList.addEventListener("click", (event) => eventBkMenuBtn(event));

statusPopupSaveBtn.addEventListener('click', saveStatusPopup);

statusPopupCloseBtn.addEventListener('click', closeStatusPopup);

statusPopup.addEventListener("close", clearStatusPopup);

editDialogSaveBtn.addEventListener("click",(event) => saveEditDrawer(event));

editDialogCloseBtn.addEventListener("click", closeEditDialog);

editDialog.addEventListener("close", clearEditDialog);