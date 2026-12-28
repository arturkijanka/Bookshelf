import { library } from "./books.js";

export function saveLibrary() {
  localStorage.setItem("library", JSON.stringify(library));
}

export function loadLibrary() {
    try {
        let savedLibrary = localStorage.getItem("library");
        if (savedLibrary === null) {
            return;
        }
        savedLibrary = JSON.parse(savedLibrary);
        if (!Array.isArray(savedLibrary)) {
          throw new Error("wczytane książi nie sa tablica");
        }
        if (
            savedLibrary.every(
                obj =>
                    obj !== null &&
                    typeof obj === 'object' &&
                    typeof obj.title === 'string' &&
                    typeof obj.author === 'string' &&
                    typeof obj.genre === 'string' &&
                    typeof obj.pageCount === 'number' &&
                    typeof obj.status === 'string')
        ){  
            library.push(...savedLibrary);
        }else{
            throw new Error("błędne dane");
        }
    }catch(error) {
        console.error(error.message);
    }
}
