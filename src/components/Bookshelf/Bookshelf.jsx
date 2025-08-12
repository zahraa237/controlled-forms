import { useState } from "react";

const BookShelf = () => {
  const [books, setBooks] = useState([
    { title: "Fourth Wing", author: "Rebecca Yarros" },
    { title: "The Lion, the Witch and the Wardrobe", author: "C.S. Lewis" },
  ]);

  const [newBook, setNewBook] = useState({
    title: "",
    author: "",
  });

  const handleInputChange = (event) => {
    console.log("it is working");
    setNewBook({ ...newBook, [event.target.name]: event.target.value });
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const newBooks = [...books, newBook];
    setBooks(newBooks);
  };

  return (
    <>
      <div className="bookshelfDiv">
        <div className="formDiv">
          <h3>Add a Book</h3>
          <form onSubmit={handleSubmit}>
            <label htmlFor="title">title: </label>
            <input
              id="title"
              name="title"
              type="text"
              value={newBook.title}
              onChange={handleInputChange}
            />
            <label htmlFor="author">author: </label>
            <input
              id="author"
              name="author"
              type="text"
              value={newBook.author}
              onChange={handleInputChange}
            />
            <input type="submit" value="submit" />
          </form>
        </div>
        <div className="bookCardsDiv">
          {books.map((book, index) => {
            return (
              <>
                <div key={index} className="bookCard">
                  <h2>{book.title}</h2>
                  <p>by {book.author}</p>
                </div>
              </>
            );
          })}
        </div>
      </div>
    </>
  );
};

export default BookShelf;
