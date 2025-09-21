'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { SubmitHandler, useForm } from 'react-hook-form';
import { z } from 'zod';
import { useRouter } from 'next/navigation';

const schema = z.object({
    first_name: z.string().min(1, "Nombre requerido"),
    last_name: z.string().min(1, "Apellido requerido"),
    birth_year: z.number()
    .int("Debe ser entero")
    .min(1800, "Año inválido"),
    description: z.string().min(5, "Descripción corta"),
    image: z.string().url("Debe ser una URL válida"),
    email: z.string().email("Email inválido"),
  });

type FormFields = z.infer<typeof schema>;

export const AuthorForm = () => {
  const router = useRouter();

  const { register, handleSubmit, setError, formState: { errors, isSubmitting } } =
    useForm<FormFields>({
      resolver: zodResolver(schema),
      defaultValues: {
        first_name: "",
        last_name: "",
        birth_year: new Date().getFullYear(),
        description: "",
        image: "",
        email: "",
      },
    });

  const onSubmit: SubmitHandler<FormFields> = async (data) => {
    try {
      const response = await fetch("/api/authors", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...data,        
        }),
      });

      if (!response.ok) throw new Error("Error al crear autor");

      await response.json();
      router.push("/home/authors"); 
    } catch {
      setError("root", { message: "Error al crear el autor" });
    }
  };

  return (
    <main className="p-8 max-w-xl mx-auto">
      <h1 className="text-2xl font-bold mb-6">Crear Autor</h1>
      <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-3">
        <input {...register('first_name')} placeholder="Nombre" className="border p-2" />
        {errors.first_name && <span className="text-red-500">{errors.first_name.message}</span>}

        <input {...register('last_name')} placeholder="Apellido" className="border p-2" />
        {errors.last_name && <span className="text-red-500">{errors.last_name.message}</span>}

        <input
          {...register('birth_year', { valueAsNumber: true })}
          type="number"
          placeholder="Año de nacimiento"
          className="border p-2"
        />
        {errors.birth_year && <span className="text-red-500">{errors.birth_year.message}</span>}

        <textarea {...register('description')} placeholder="Descripción" className="border p-2" />
        {errors.description && <span className="text-red-500">{errors.description.message}</span>}

        <input {...register('image')} placeholder="URL de imagen" className="border p-2" />
        {errors.image && <span className="text-red-500">{errors.image.message}</span>}

        <input {...register('email')} type="email" placeholder="Email" className="border p-2" />
        {errors.email && <span className="text-red-500">{errors.email.message}</span>}

        <button disabled={isSubmitting} type="submit" className="bg-blue-500 text-white p-2 rounded">
          {isSubmitting ? "Cargando..." : "Crear"}
        </button>

        {errors.root && <span className="text-red-500">{errors.root.message}</span>}
      </form>
    </main>
  );
};