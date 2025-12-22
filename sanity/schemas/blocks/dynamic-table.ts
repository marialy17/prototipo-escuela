import { defineField, defineType } from "sanity";

export default defineType({
  name: "dynamicTable",
  title: "Tabla Dinámica",
  type: "object",
  fields: [
    defineField({
      name: "title",
      title: "Título de la Tabla",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "columns",
      title: "Columnas",
      type: "array",
      of: [
        defineField({
          name: "column",
          title: "Columna",
          type: "object",
          fields: [
            defineField({
              name: "name",
              title: "Nombre de la Columna",
              type: "string",
              validation: (Rule) => Rule.required(),
            }),
            defineField({
              name: "type",
              title: "Tipo de Dato",
              type: "string",
              options: {
                list: [
                  { title: "Texto", value: "text" },
                  { title: "Número", value: "number" },
                  { title: "Fecha", value: "date" },
                  { title: "Booleano", value: "boolean" },
                ],
              },
              validation: (Rule) => Rule.required(),
            }),
          ],
        }),
      ],
      validation: (Rule) => Rule.min(1).error("Debe tener al menos una columna"),
    }),
    defineField({
      name: "features",
      title: "Funcionalidades",
      type: "array",
      of: [
        {
          type: "object",
          title: "Funcionalidad",
          fields: [
            {
              name: "feature",
              title: "Función",
              type: "string",
              options: {
                list: [
                  { title: "Ver", value: "view" },
                  { title: "Crear", value: "create" },
                  { title: "Editar", value: "edit" },
                  { title: "Eliminar", value: "delete" },
                  { title: "Filtros", value: "filters" },
                ],
                layout: "radio", // solo una por objeto
              },
            },
            {
              name: "roles",
              title: "Roles permitidos",
              type: "array",
              of: [{ type: "string" }],
              options: {
                layout: "grid",
                list: [
                  { title: "Super Admin", value: "superadmin" },
                  { title: "Admin", value: "admin" },
                  { title: "Maestro", value: "teacher" },
                  { title: "Usuario", value: "user" },
                ],
              },
            },
          ],
        },
      ],
    }),
  ],
  preview: {
    select: {
      title: "title",
    },
    prepare({ title }) {
      return {
        title: title || "Tabla Dinámica",
        subtitle: "Bloque de tabla dinámica",
      };
    },
  },
});
