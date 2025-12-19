import { memberships } from "@/app/data/memberships";
import { slugify } from "@/app/utils/slugify";
import { notFound } from "next/navigation";
import Header from "@/app/components/Header";
import Footer from "@/app/components/Footer";
import MembershipCard from "@/app/components/MembershipCard";
import styles from "./page.module.css";

interface Props {
  params: Promise<{
    slug: string;
  }>;
}

export default async function MembershipPage({ params }: Props) {
  const { slug } = await params;

  const membership = memberships.find(
    (m) => slugify(m.name) === slug
  );

  if (!membership) {
    notFound();
  }

  return (
    <main className={styles.main}>
      <Header />
      <MembershipCard membership={membership} />
      <Footer />
    </main>
  );
}
