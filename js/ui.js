const bookList = document.querySelector("#my-books-list");
const statusPopup = document.querySelector("#status-popup");
const selectStatusPopup = document.querySelector("#status-popup-select");
const statusPopupSaveBtn = document.querySelector("#save-popup");
const statusPopupCloseBtn = document.querySelector("#close-popup");
const editDialog = document.querySelector("#edit-book-dialog");
const editDialogSaveBtn = document.querySelector("#save-edit-book");
const editDialogCloseBtn = document.querySelector("#close-edit-book");
const editDialogTitle = document.querySelector("#edit-book-title");
const editDialogAuthor = document.querySelector("#edit-book-author");
const editDialogGenre = document.querySelector("#edit-genre");
const editDialogStatus = document.querySelector("#edit-status-select");
const editDialogPageCount = document.querySelector("#edit-page-count");
const formEditBook = document.querySelector("#edit-book");
let editedBk = {};
const statList = document.querySelector("#stats-list");
const statChart = document.querySelector('#books-chart');

import { library } from "./books.js";
import { filterBooks } from "./filters.js";
import { saveLibrary } from "./storage.js";
import { validEditForm } from "./validation.js";
import { calcStats, statsBk, percentBkR  } from "./statistics.js";

const STATUS_LABELS = {
  unread: "Do przeczytania",
  reading: "W trakcie czytania",
  read: "Przeczytana",
};

export function renderBooks() {
  bookList.textContent = "";
  const filteredBooks = filterBooks(library);

  if (filteredBooks.length === 0) {
    dsplMsg("Brak książek");
    return;
  }

  filteredBooks.forEach(function (book) {
    const listEl = document.createElement("li");
    listEl.classList.add("list-element");
    const descCnt = document.createElement("div");
    descCnt.classList.add("description-container");
    const bkTitle = document.createElement("h3");
    bkTitle.textContent = book.title;
    const bkAuthor = document.createElement("p");
    bkAuthor.textContent = book.author;
    const bkStatus = document.createElement("p");
    bkStatus.textContent = `Status: ${STATUS_LABELS[book.status]}`;
    const bkMenu = document.createElement("div");
    bkMenu.classList.add("book-menu");
    const btnStatus = bkMenuStatusBtn(book);
    const btnEdit = bkMenuEditBtn(book);
    const btnDel = bkMenuDelBtn(book);

    descCnt.append(bkTitle);
    descCnt.append(bkAuthor);
    descCnt.append(bkStatus);
    bkMenu.append(btnStatus);
    bkMenu.append(btnEdit);
    bkMenu.append(btnDel);
    listEl.append(descCnt);
    listEl.append(bkMenu);
    bookList.append(listEl);
  });
}

export function dsplMsg(text) {
  const msg = document.createElement("li");
  msg.textContent = text;
  bookList.append(msg);
}

function bkMenuStatusBtn(book) {
  const btnStatus = document.createElement("button");
  btnStatus.classList.add("book-menu-btn");
  btnStatus.type = "button";
  btnStatus.textContent = "Zmień status";
  btnStatus.dataset.akcja = "change-status";
  btnStatus.dataset.id = book.id;
  return btnStatus;
}

function bkMenuEditBtn(book) {
  const btnEdit = document.createElement("button");
  btnEdit.classList.add("book-menu-btn");
  btnEdit.type = "button";
  btnEdit.textContent = "Edytuj";
  btnEdit.dataset.akcja = "edit";
  btnEdit.dataset.id = book.id;
  return btnEdit;
}

function bkMenuDelBtn(book) {
  const btnDel = document.createElement("button");
  btnDel.classList.add("book-menu-btn");
  btnDel.type = "button";
  btnDel.textContent = "Usuń";
  btnDel.dataset.akcja = "delete";
  btnDel.dataset.id = book.id;
  return btnDel;
}

export function showBkMenu(event) {
  const selectedBk = event.target.closest(".list-element");
  if (selectedBk === null || !bookList.contains(selectedBk)) {
    return;
  }
  const selectedClass = selectedBk.querySelector(".book-menu");
  const ifOpn = selectedClass.classList.contains("open");
  bookList.querySelectorAll(".book-menu").forEach(function (element) {
    element.classList.remove("open");
  });
  if (!ifOpn) {
    selectedClass.classList.add("open");
  }
}

export function eventBkMenuBtn(event) {
  const selectedBtn = event.target.closest(".book-menu-btn");
  if (selectedBtn === null || !bookList.contains(selectedBtn)) {
    return;
  }
  const selectedBk = library.find(
    (bk) => bk.id === Number(selectedBtn.dataset.id),
  );
  if (!selectedBk) {
    return;
  }

  if (selectedBtn.dataset.akcja === "change-status") {
    eventBkMenuBtnStatus(selectedBk);
    return;
  }
  if (selectedBtn.dataset.akcja === "edit") {
    eventBkMenuBtnEdit(selectedBk);
    return;
  }
  if (selectedBtn.dataset.akcja === "delete") {
    eventBkMenuBtnDel(selectedBk);
    return;
  }
}

function eventBkMenuBtnStatus(bk) {
  editedBk = bk;
  statusPopup.showModal();
}

function eventBkMenuBtnEdit(bk) {
  editDialogTitle.value = bk.title;
  editDialogAuthor.value = bk.author;
  editDialogGenre.value = bk.genre;
  editDialogStatus.value = bk.status;
  editDialogPageCount.value = bk.pageCount;
  editedBk = bk;
  editDialog.showModal();
  editDialog.classList.add("is-open");
}

function eventBkMenuBtnDel(bk) {
  if (!bk) {
    return;
  }
  const decision = confirm("Czy chcesz usunąć książkę");
  if (!decision) {
    return;
  }
  const index = library.findIndex((book) => book.id === bk.id);
  if (index !== -1) {
    library.splice(index, 1);
    renderBooks();
    renderStats();
    saveLibrary();
  }
  return;
}

export function saveStatusPopup() {
  const newStatus = selectStatusPopup.value;
  if (!newStatus) {
    return;
  }
  editedBk.status = newStatus;
  statusPopup.close();
  renderBooks();
  renderStats();
  saveLibrary();
}

export function closeStatusPopup() {
  statusPopup.close();
}

export function clearStatusPopup() {
  selectStatusPopup.value = "";
  editedBk = {};
}

export function saveEditDrawer(event) {
  event.preventDefault();

  const newTitle = editDialogTitle.value;
  const newAuthor = editDialogAuthor.value;
  const newGenre = editDialogGenre.value;
  const newStatus = editDialogStatus.value;
  const newPageCount = Number(editDialogPageCount.value);
  const validForm = validEditForm();
  if (validForm) {
    editedBk.title = newTitle;
    editedBk.author = newAuthor;
    editedBk.genre = newGenre;
    editedBk.status = newStatus;
    editedBk.pageCount = newPageCount;
    editDialog.close();
    renderBooks();
    renderStats();
    saveLibrary();
  }
}

export function closeEditDialog() {
  editDialog.close();
}

export function clearEditDialog() {
  formEditBook.reset();
  editedBk = {};
}

// STATISTIC

export function renderStats() {
  calcStats();
  statList.textContent = "";
  const listEl = document.createElement("li");
  listEl.classList.add("stat-card");
  const cntStat = document.createElement("div");
  const bkTotal = document.createElement("h3");
  bkTotal.textContent = `Wszystkie książki: ${statsBk.total}`;
  const bkRead = document.createElement("p");
  bkRead.textContent = `Przeczytane: ${statsBk.read}`;
  const bkUnread = document.createElement("p");
  bkUnread.textContent = `Do przeczytania: ${statsBk.unread}`;
  const bkReading = document.createElement("p");
  bkReading.textContent = `W trakcie czytania: ${statsBk.reading}`;

  cntStat.append(bkTotal);
  cntStat.append(bkRead);
  cntStat.append(bkReading);
  cntStat.append(bkUnread);
  listEl.append(cntStat);
  statList.append(listEl);
  drawChart()
}

export function drawChart() {
  statChart.textContent = "";
  const svgNS = "http://www.w3.org/2000/svg";

  if(statsBk.total === 0) {
    const circleEmpty = document.createElementNS(svgNS, "circle");

    circleEmpty.setAttribute("cx", "100");
    circleEmpty.setAttribute("cy", "100");
    circleEmpty.setAttribute("r", "70");
    circleEmpty.setAttribute("fill", "none");
    circleEmpty.setAttribute("stroke", "gray");
    circleEmpty.setAttribute("stroke-width", "20");

    statChart.append(circleEmpty);
    return;
  }
  const circleRead = document.createElementNS(svgNS, "circle");

    circleRead.setAttribute("cx", "100");
    circleRead.setAttribute("cy", "100");
    circleRead.setAttribute("r", "70");
    circleRead.setAttribute("fill", "none");
    circleRead.setAttribute("stroke", "green");
    circleRead.setAttribute("stroke-width", "20");
    circleRead.setAttribute("stroke-dasharray", `${(440 * percentBkR.read) / 100} ${(440-(440 * percentBkR.read) / 100)}`);
    circleRead.setAttribute("transform", "rotate(-90 100 100)");

  const circleReading = document.createElementNS(svgNS, "circle");

    circleReading.setAttribute("cx", "100");
    circleReading.setAttribute("cy", "100");
    circleReading.setAttribute("r", "70");
    circleReading.setAttribute("fill", "none");
    circleReading.setAttribute("stroke", "yellow");
    circleReading.setAttribute("stroke-width", "20");
    circleReading.setAttribute("stroke-dasharray", `${(440 * percentBkR.reading) / 100} ${(440-(440 * percentBkR.reading) / 100)}`);
    circleReading.setAttribute("transform", "rotate(-90 100 100)");
    circleReading.setAttribute("stroke-dashoffset", `${-(440 * percentBkR.read) / 100}`);

  const circleUnread = document.createElementNS(svgNS, "circle");

    circleUnread.setAttribute("cx", "100");
    circleUnread.setAttribute("cy", "100");
    circleUnread.setAttribute("r", "70");
    circleUnread.setAttribute("fill", "none");
    circleUnread.setAttribute("stroke", "red");
    circleUnread.setAttribute("stroke-width", "20");
    circleUnread.setAttribute("stroke-dasharray", `${(440 * percentBkR.unread) / 100} ${(440-(440 * percentBkR.unread) / 100)}`);
    circleUnread.setAttribute("transform", "rotate(-90 100 100)");
    circleUnread.setAttribute("stroke-dashoffset", `${-(((440 * percentBkR.read) / 100) + ((440 * percentBkR.reading) / 100))}`);

  statChart.append(circleRead);
  statChart.append(circleReading);
  statChart.append(circleUnread);
}
