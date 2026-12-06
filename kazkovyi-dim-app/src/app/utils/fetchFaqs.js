import { client } from "@/sanity/client";

export async function fetchFaqs() {
  const FAQ_QUERY = `
    *[_type == "faq"] | order(order asc, _createdAt asc) {
      _id,
      questionES,
      questionEN,
      questionUK,
      descriptionES,
      descriptionEN,
      descriptionUK,
      image,
      order
    }
  `;

  const options = {
    next: { revalidate: 30 },
  };

  return await client.fetch(FAQ_QUERY, {}, options);
}