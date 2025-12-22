import { defineField, defineType } from "sanity";
import { Table } from "lucide-react";

export default defineType({
  name: "table-view",
  type: "object",
  title: "Table: View",
  description: "Tabla de datos para el dashboard",
  icon: Table,

  fields: [
    defineField({
      name: "title",
      title: "Título",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),

    defineField({
      name: "resource",
      title: "Recurso",
      type: "string",
      description: "Tipo de datos a mostrar",
      options: {
        list: [
          { title: "Usuarios", value: "users" },
          { title: "Alumnos", value: "students" },
          { title: "Profesores", value: "teachers" },
        ],
      },
    }),

    defineField({
      name: "columns",
      title: "Columnas",
      type: "array",
      of: [
        defineField({
          name: "column",
          type: "object",
          fields: [
            { name: "key", type: "string", title: "Campo" },
            { name: "label", type: "string", title: "Etiqueta" },
            {
              name: "editable",
              type: "boolean",
              title: "Editable",
              initialValue: false,
            },
          ],
        }),
      ],
    }),
  ],

  preview: {
    select: {
      title: "title",
    },
    prepare({ title }) {
      return {
        title: title || "Table View",
        subtitle: "Dashboard Table",
      };
    },
  },
});
