type Book={
    title:string,
    author:string,
    isAvailable:boolean,
}

const Book={
    title: "The Little Prince",
    author: "Antoine de Saint-Exupery",
    isAvailable:true,
}
function getBookInfo(book: Book): string {
    return `${book.title} — ${book.author},
     ${book.isAvailable ? "Книга доступна" : "Книга выдана"}`;
}

console.log(getBookInfo(Book));
