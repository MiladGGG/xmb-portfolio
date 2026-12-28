import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { XmbShell } from "@/components/xmb/XmbShell";
import { columns, findLocation, siteTitle, titleFor } from "@/content/site";

type CatchAllProps = {
  params: Promise<{ slug?: string[] }>;
};

export function generateStaticParams() {
  const params: { slug: string[] }[] = [{ slug: [] }];
  for (const column of columns) {
    params.push({ slug: [column.id] });
    for (const item of column.items) {
      params.push({ slug: [column.id, item.id] });
    }
  }
  return params;
}

export async function generateMetadata({ params }: CatchAllProps): Promise<Metadata> {
  const { slug } = await params;
  const location = findLocation(slug);
  if (!location) return { title: { absolute: siteTitle } };
  return {
    title: { absolute: titleFor(location.item.label) },
    description: location.item.description ?? location.column.label,
  };
}

export default async function Page({ params }: CatchAllProps) {
  const { slug } = await params;
  const location = findLocation(slug);
  if (!location) notFound();

  return (
    <XmbShell
      initialColumnIndex={location.columnIndex}
      initialItemIndex={location.itemIndex}
    />
  );
}
