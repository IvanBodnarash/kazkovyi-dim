import { client } from "@/sanity/client";

export async function fetchServices() {
  const SERVICES_QUERY = `*[_type == "services"] | order(coalesce(publishedAt, _createdAt) desc){
    _id,
    title,
    image,
    shortDescription,
    description,
    gallery[]{
      _key,
      alt,
      asset,
      "dimensions": asset->metadata.dimensions
    },
    publishedAt
  }`;

  const options = { next: { revalidate: 30 } };

  return await client.fetch(SERVICES_QUERY, {}, options);
}
