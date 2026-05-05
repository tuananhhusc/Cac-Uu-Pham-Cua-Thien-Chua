import { Metadata } from "next";
import { siteConfig } from "@/lib/constants";
import ArticleClient from "./ArticleClient";

export const metadata: Metadata = {
  title: "Khảo Luận",
  description: siteConfig.description,
};

export default function ArticlePage() {
  return <ArticleClient />;
}
