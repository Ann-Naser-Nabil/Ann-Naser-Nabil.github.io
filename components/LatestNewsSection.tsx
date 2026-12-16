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
    <section className="grid gap-6">
      <SectionHeader title="Recent Updates" href="/news" />
      <ul className="ac-plate divide-y divide-rule px-5 md:px-6">
        {recentNews.map((item) => (
          <li key={item.slug}>
            <Link
              href={`/news/${item.slug}`}
              className="group grid gap-1 py-4 md:grid-cols-[1fr_auto] md:items-baseline md:gap-6"
            >
              <p className="text-[.97rem] font-medium leading-6 text-ink underline decoration-transparent underline-offset-[.22em] group-hover:decoration-accent">
                {item.metadata.title}
              </p>
              <p className="t-date">{formatDate(item.metadata.date || '')}</p>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
