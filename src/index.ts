const title:string= "Мастер и Маргарита"
const author:string= "Михаил Булгаков"
const isAvailable:boolean=true;

function getBookInfo(title:string, author:string):string {
    return `${title} - ${author}`
}
const   getAvailabilityMessage=(isAvailable: boolean):string=>{
         return isAvailable ? "Книга доступна" : "Книга выдана"
}
console.log(getBookInfo(title,author));
console.log(getAvailabilityMessage(isAvailable));
console.log(getAvailabilityMessage(false));
