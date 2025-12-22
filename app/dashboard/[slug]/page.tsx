import { client } from "@/sanity/lib/client" 
import { notFound } from "next/navigation"

// Función para traer datos de Sanity
async function getSanityPage(slug: string) {
  const query = `*[_type == "page" && slug.current == $slug][0]{
    title,
    content
  }`
  const data = await client.fetch(query, { slug })
  return data
}

export default async function DynamicSanityPage({ params }: { params: { slug: string } }) {
  const page = await getSanityPage(params.slug)

  if (!page) {
    return notFound()
  }

  return (
    <div className="space-y-4">
      <h1 className="text-3xl font-bold">{page.title}</h1>
      
      {/* Aquí renderizas el contenido de Sanity (PortableText, etc) */}
      <div className="prose dark:prose-invert">
        {/* <PortableText value={page.content} /> */}
        <p>Aquí iría el contenido traído de Sanity...</p>
      </div>
    </div>
  )
}