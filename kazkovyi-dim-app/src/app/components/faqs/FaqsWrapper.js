import { fetchFaqs } from "@/app/utils/fetchFaqs";
import FaqsClient from "./FaqsClient";

export default async function FaqsWrapper() {
  const faqs = await fetchFaqs();

  return <FaqsClient faqs={faqs} />;
}
