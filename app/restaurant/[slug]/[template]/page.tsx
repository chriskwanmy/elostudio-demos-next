import { notFound } from "next/navigation";
import { getRestaurant, getAllSlugs, TEMPLATES, TemplateNum, TEMPLATE_NAMES } from "@/lib/restaurants";
import Template1 from "@/components/templates/Template1";
import Template2 from "@/components/templates/Template2";
import Template3 from "@/components/templates/Template3";
import Template4 from "@/components/templates/Template4";
import Template5 from "@/components/templates/Template5";

interface Props {
  params: { slug: string; template: string };
}

export async function generateStaticParams() {
  const slugs = getAllSlugs();
  return slugs.flatMap((slug) =>
    TEMPLATES.map((t) => ({ slug, template: `t${t}` }))
  );
}

export async function generateMetadata({ params }: Props) {
  const restaurant = getRestaurant(params.slug);
  if (!restaurant) return {};
  const tNum = parseInt(params.template.replace("t", "")) as TemplateNum;
  const tName = TEMPLATE_NAMES[tNum] ?? "";
  return {
    title: `${restaurant.name} — ${tName} Demo | Elo Studio`,
    description: restaurant.about ?? `Demo website for ${restaurant.name}`,
  };
}

export default function RestaurantPage({ params }: Props) {
  const restaurant = getRestaurant(params.slug);
  if (!restaurant) notFound();

  const tNum = parseInt(params.template.replace("t", ""));
  if (isNaN(tNum) || tNum < 1 || tNum > 5) notFound();

  const templates = {
    1: Template1,
    2: Template2,
    3: Template3,
    4: Template4,
    5: Template5,
  } as const;

  const TemplateComponent = templates[tNum as TemplateNum];
  return <TemplateComponent restaurant={restaurant} />;
}
