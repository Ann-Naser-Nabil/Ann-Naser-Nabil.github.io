import React from "react";
import Link from "next/link";
import { formatDate, getNews } from "@/app/news/utils";
import SectionHeader from "./SectionHeader";

export default function LatestNewsSection() {
  const newsItems = getNews().sort((a, b) => {
    return new Date(b.metadata.date || '').getTime() - new Date(a.metadata.date || '').getTime();
  });
  const recentNews = newsItems.slice(0, 3);

  return (
    <section className="grid gap-5">
      <SectionHeader title="Recent Updates" href="/news" />
      <ul className="divide-y divide-neutral-200 rounded-xl border border-neutral-200 bg-white px-5 dark:divide-neutral-700 dark:border-neutral-700 dark:bg-neutral-800">
        {recentNews.map((item, index) => (
          <li key={item.slug}>
            <Link
              href={`/news/${item.slug}`}
              className={`grid gap-1 md:grid-cols-[1fr_auto] md:gap-6 ${
                index === 0
                  ? "pb-4 pt-5"
                : index === recentNews.length - 1
                  ? "pb-5 pt-4"
                  : "py-4"
              }`}
            >
              <p className="text-sm font-medium hover:underline">{item.metadata.title}</p>
              <p className="text-sm text-neutral-500">
                {formatDate(item.metadata.date || '')}
              </p>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
