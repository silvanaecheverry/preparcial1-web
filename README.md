# Preparcial 1  - Silvana Echeverry Monsalve 202310470

# En api/authors
1. En route.ts establezco mi API, ademas tengo el endpoint a GET que lista todos los autores y POST que me sube los autores. 
2. [id] -> route.ts hago los otros llamados a las funciones CRUD ya especificas a solo un autor (por eso el id) y lo establezco como otro endpoint a delete (elimina un autor) GET (me da un autor), y PUT (me edita solo un autor)

# home 
en home creo mis dos rutas principales authors y crear 

## authors
_componentes: en authorsgrids establezco toda mi logica, hago el llamado a la api y la renderizo. ademas tengo la logica de eliminar al autor, y muestra la pagina "principal" donde veo a los autores y pues puedo editarlos o eliminarlos, es la principal porque ahi llamo a la API

[id] -> page.tsx aqui manejo la pagina para editar a mis autores
1. guardo los estados de los autores que estoy editando (siempre se actualiza y guarda una copia )
2. cargo los datos con use effect
3. llama a la api para hacer el PUT 
4. y luego llena el formulario de nuevo 

# crear 
aqui manejo el formulario 
1. en el esquema de validación verifico todos los datos, Si algo no cumple las reglas, Zod genera un error con el mensaje que puse
2. type FormFields = z.infer<typeof schema>; : Convierte el esquema de Zod en un tipo de TypeScript
3. aca inicializo el formulario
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

4. para enviar el formulario uso onsummit
5. hago el formulario en JSX