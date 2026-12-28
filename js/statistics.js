export let statsBk = {};
export let percentBkR = {};

import { library } from './books.js';


export function calcStats() {
    statsBk.total = library.length;
    statsBk.read = library.filter(bk => bk.status === 'read').length;
    statsBk.unread = library.filter(bk => bk.status === 'unread').length;
    statsBk.reading = library.filter(bk => bk.status === 'reading').length;
    calcPercent();
    return statsBk;
} 

function calcPercent() {
    if(statsBk.total === 0) {
        percentBkR = {
            read: 0,
            reading: 0,
            unread: 0,
        }
        return percentBkR;
    }
    percentBkR = {
        read: (statsBk.read / statsBk.total) * 100,
        reading: (statsBk.reading / statsBk.total) * 100,
        unread: (statsBk.unread / statsBk.total) * 100,
    }
    return percentBkR;
}