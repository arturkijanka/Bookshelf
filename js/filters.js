const filterSelectGenre = document.querySelector("#filter-genre");
const filterSelectStatus = document.querySelector('#filter-status');
const filterInputSearch = document.querySelector('#filter-search');

function filterBooksGenre(array) {
    const filterGenre = filterSelectGenre.value;
    if(filterGenre === "") {
        return array;
    }
    const filteredBooks = array.filter(book => book.genre === filterGenre);
    return filteredBooks;
}

function filterBooksStatus(array) {
    const filterStatus = filterSelectStatus.value;
    if(filterStatus === "") {
        return array;
    }
    const filteredBooks = array.filter(book => book.status === filterStatus);
    return filteredBooks;
}
/*
function filterBookSearch(array){
    const filterSearch = filterInputSearch.value.toLowerCase().trim();
    if(filterSearch === "") {
        return array;
    }
    const bkBySearch = array.filter(function (book) {
        return( 
        book.title.toLowerCase().includes(filterSearch) ||
        book.author.toLowerCase().includes(filterSearch)
        )
    })
    return bkBySearch;
}

export function filterBooks(array) {
    const bkByGenre = filterBooksGenre(array);
    const bkByStatus = filterBooksStatus(bkByGenre);
    const bkBySearch = filterBookSearch(bkByStatus);
    return bkBySearch;    
}*/