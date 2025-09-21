'use client';

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Author } from "../model/Author.interface";

export const AuthorsGrid = () => {
  const [authors, setAuthors] = useState<Author[]>([]);
  const router = useRouter();

  useEffect(() => {
    getAuthors();
  }, []);

  const getAuthors = async () => {
    const response = await fetch('/api/authors');
    const authors = await response.json();
    setAuthors(authors);
  };

  const handleDelete = async (id: number) => {
    if (!confirm("¿Seguro que deseas eliminar este autor?")) return;
    const res = await fetch(`/api/authors/${id}`, { method: "DELETE" });
    if (res.ok) {
      setAuthors(prev => prev.filter(a => a.id !== id));
    } else {
      alert("Error al eliminar el autor");
    }
  };

  return (
    <div>
      <h1>Authors</h1>
      <div className="grid grid-cols-3 gap-4">
        {authors.map(author => (
          <div
            key={author.id}
            className={`p-4 rounded text-white ${
              author.is_alive ? "bg-green-500" : "bg-red-500"
            }`}
          >
            <h1>{author.first_name} {author.last_name}</h1>
            <p>{author.email}</p>
            <div className="flex gap-2 mt-2">
              {/* Editar */}
              <button
                    onClick={() => router.push(`/home/authors/${author.id}`)}
                    className="bg-blue-600 px-2 py-1 rounded"
                    >
                    Editar
                    </button>

              {/* Eliminar */}
              <button
                onClick={() => handleDelete(author.id)}
                className="bg-black px-2 py-1 rounded"
              >
                Eliminar
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};