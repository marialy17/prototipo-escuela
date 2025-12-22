import { defineField, defineType } from "sanity";

export default defineType({
  name: "tableRow",
  title: "Fila de Tabla",
  type: "document",
  fields: [
    defineField({
      name: "tableId",
      title: "ID de la Tabla",
      type: "string",
      description: "Referencia al ID de la tabla dinámica",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "data",
      title: "Datos de la Fila",
      type: "object",
      description: "Objeto con claves correspondientes a las columnas de la tabla",
      fields: [
        defineField({
          name: "placeholder",
          title: "Placeholder",
          type: "string",
          hidden: true,
          readOnly: true,
        }),
      ],
    }),
  ],
  preview: {
    select: {
      tableId: "tableId",
    },
    prepare({ tableId }) {
      return {
        title: `Fila de Tabla ${tableId}`,
      };
    },
  },
});
