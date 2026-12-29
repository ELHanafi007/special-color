import Workshop from "../../Workshop";
import { paths } from "../../Services";
import { notFound } from "next/navigation";
type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export function generateStaticParams() {
  return paths.map((slug) => ({ slug }));
}
export async function generateMetadata({ params }: Props) {
  return {
    title:
      ["السمكرة", "مطابقة الألوان", "معالجة الخدوش", "تجديد الطلاء"][
        paths.indexOf((await params).slug)
      ] + " | Special Color",
  };
}
export default async function Page({ params }: Props) {
  const index = paths.indexOf((await params).slug);
  if (index < 0) notFound();
  return <Workshop page="services" index={index} />;
}
