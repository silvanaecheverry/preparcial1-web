'use client'

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { Author } from "../model/Author.interface";

export default function EditAuthorPage() {
  const router = useRouter();
  const { id } = useParams<{ id: string }>();
  const [author, setAuthor] = useState<Author | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    const fetchAuthor = async () => {
      const res = await fetch(`/api/authors/${id}`);
      if (res.ok) {
        const data: Author = await res.json();
        setAuthor(data);
      }
      setLoading(false);
    };
    fetchAuthor();
  }, [id]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!author) return;
    setAuthor({ ...author, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!author) return;

    setSaving(true);
    const res = await fetch(`/api/authors/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(author),
    });

    if (res.ok) {
      router.push("/home/authors");
    } else {
      alert("Error al actualizar autor");
    }
    setSaving(false);
  };

  if (loading) return <div className="p-8">Cargando...</div>;
  if (!author) return <div className="p-8 text-red-500">Autor no encontrado</div>;

  return (
    <main className="p-8 max-w-xl mx-auto">
      <h1 className="text-2xl font-bold mb-6">Editar Autor</h1>
      <form onSubmit={handleSubmit} className="flex flex-col gap-3">
        <input
          name="first_name"
          value={author.first_name}
          onChange={handleChange}
          className="border p-2"
        />
        <input
          name="last_name"
          value={author.last_name}
          onChange={handleChange}
          className="border p-2"
        />
        <input
          name="email"
          value={author.email}
          onChange={handleChange}
          className="border p-2"
        />
        <input
          name="birth_year"
          type="number"
          value={author.birth_year}
          onChange={handleChange}
          className="border p-2"
        />
        <input
          name="country"
          value={author.country}
          onChange={handleChange}
          className="border p-2"
        />
        <button
          type="submit"
          disabled={saving}
          className="bg-blue-500 text-white p-2 rounded"
        >
          {saving ? "Guardando..." : "Guardar"}
        </button>
      </form>
    </main>
  );
}