import BookCard from "@/components/BookCard";

export default function Page() {
  const books = [
    { title: "The Great Gatsby", author: "F. Scott Fitzgerald" },
    { title: "1984", author: "George Orwell" },
    { title: "To Kill a Mockingbird", author: "Harper Lee" }
  ];

  return (
    <div style={{ padding: "20px" }}>
      <h1>Book List</h1>

      {books.map((book, index) => (
        <BookCard
          key={index}
          title={book.title}
          author={book.author}
        />
      ))}
    </div>
  );
}