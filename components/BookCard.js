export default function BookCard({ title, author }) {
  return (
    <div className="border rounded-xl p-4 shadow-md mb-4 bg-white">
      <h3 className="font-semibold text-lg text-amber-300">
        Title: {title}
      </h3>
      <p className="text-gray-600">
        Author: {author}
      </p>
    </div>
  );
}

