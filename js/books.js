export const library = [];
export const bookList = document.querySelector("#my-books-list");

import { calcStats } from './statistics.js';
import { renderBooks, renderStats } from './ui.js';


export function createBook(object) {
    let newBook = {};

    newBook.title = object["form-book-title"].trim();
    newBook.author = object["form-book-author"].trim();
    newBook.genre = object["form-genre"];
    newBook.pageCount = Number(object["form-page-count"]);
    newBook.status = object["form-status"];
    newBook.id = Date.now();
    return newBook;
    }

    export function addBook(object) {
        library.push(object);
        console.log(library);
        renderBooks();
        renderStats();
    }