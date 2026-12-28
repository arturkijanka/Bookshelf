const inputTitle = document.querySelector("#form-book-title");
const inputAuthor = document.querySelector("#form-book-author");
const selectGenre = document.querySelector("#form-genre");
const inputPageCount = document.querySelector("#form-page-count");
const selectStatus = document.querySelector("#form-status");
const formAddBook = document.querySelector("#form-add-book");
const statusPopup = document.querySelector("#status-popup");
const formEditBook = document.querySelector('#edit-book');
const editDialog = document.querySelector('#edit-book-dialog');
const editDialogSaveBtn = document.querySelector('#save-edit-book');
const editDialogCloseBtn = document.querySelector('#close-edit-book');
const editDialogTitle = document.querySelector('#edit-book-title');
const editDialogAuthor = document.querySelector('#edit-book-author');
const editDialogGenre = document.querySelector('#edit-genre');
const editDialogStatus = document.querySelector('#edit-status-select');
const editDialogPageCount = document.querySelector('#edit-page-count');


export const validationChecks = {
  title: false,
  author: false,
  genre: false,
  pageCount: false,
  status: false,
};

export function validInput(input, minLength) {
  input.setCustomValidity("");
  const value = input.value;
  if (value.trim() === "") {
    input.setCustomValidity("To pole jest wymagane");
    return false;
  }
  if (value.trim().length < minLength) {
    input.setCustomValidity(`Minimalna liczba znaków: ${minLength}`);
    return false;
  }
  return true;
}

export function validSelect(select) {
  select.setCustomValidity("");
  const value = select.value;
  if (value === "") {
    select.setCustomValidity("To pole jest wymagane");
    return false;
  }
  return true;
}

export function validPageCount(input) {
  input.setCustomValidity("");
  if (input.validity.valueMissing) {
    input.setCustomValidity("To pole jest wymagane");
    return false;
  }
  if (input.validity.rangeUnderflow) {
    input.setCustomValidity("Minimalna liczba: 1");
    return false;
  }
  return true;
}

export function validateBookForm() {
  const vTitle = validInput(inputTitle, 3);
  const vAuthor = validInput(inputAuthor, 3);
  const vGenre = validSelect(selectGenre);
  const vStatus = validSelect(selectStatus);
  const vPageCount = validPageCount(inputPageCount);
  if (!vTitle || !vAuthor || !vGenre || !vStatus || !vPageCount) {
    return false;
  }
  return true;
}

function formResetFlag() {
    Object.keys(validationChecks).forEach(key => validationChecks[key] = false);
}

export function validForm(event, callback) {
  event.preventDefault();
  const vForm = validateBookForm();
  if (!vForm) {
    formAddBook.reportValidity();
    return;
  }
  console.log("formularz poprawny");
  const addBookData = new FormData(formAddBook);
  const addBookDataObj = Object.fromEntries(addBookData);
  callback(addBookDataObj);

  formAddBook.reset();
  formResetFlag();
}

// WALIDACJA EDIT BOOK DRAWER

export function validateBookEdit() {
  const vTitle = validInput(editDialogTitle, 3);
  const vAuthor = validInput(editDialogAuthor, 3);
  const vGenre = validSelect(editDialogGenre);
  const vStatus = validSelect(editDialogStatus);
  const vPageCount = validPageCount(editDialogPageCount);
  if (!vTitle || !vAuthor || !vGenre || !vStatus || !vPageCount) {
    return false;
  }
  return true;
}

export function validEditForm() {
  const vForm = validateBookEdit();
  if (!vForm) {
    formEditBook.reportValidity();
    return false;
  }
  formResetFlag();
  return true;
}