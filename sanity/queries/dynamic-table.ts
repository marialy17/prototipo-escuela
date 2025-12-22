import { groq } from "next-sanity";

// @sanity-typegen-ignore
export const dynamicTableQuery = groq`
  _type == "dynamicTable" => {
    _type,
    _key,
    title,
    columns[]{ label, value, type, _type, _key },
    features
  }
`;