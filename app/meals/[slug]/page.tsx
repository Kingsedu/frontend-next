import React from "react";
import Link from "next/link";
import classes from "./page.module.css";
import Image from "next/image";
import { getMeal } from "@/lib/meals";
import { notFound } from "next/navigation";
import { MealDetailsProps } from "@/types";
// import type { PageProps } from "next";
export const generateMetadata = async ({ params }: any) => {
  const { slug } = params;
  const meal: any = await getMeal(slug);
  if (!meal) {
    notFound();
  }

  return {
    title: meal.title,
    description: meal.description,
  };
};

const MealDetailsPage = async ({ params }: any) => {
  const { slug } = params;
  const meal: any = await getMeal(slug);

  meal.instructions = meal?.instructions.replace(/\n/g, "<br />");
  if (!meal) {
    notFound();
  }

  return (
    <>
      <header className={classes.header}>
        <div className={classes.image}>
          <Image src={meal.image} alt={meal.title} fill />
        </div>
        <div className={classes.headerText}>
          <h1>{meal.title}</h1>
        </div>
        <p className={classes.creator}>
          by <a href={`mailto:${meal.creator_email}`}>{meal.creator}</a>
        </p>
        <p className={classes.summary}>{meal.summary}</p>
      </header>
      <main
        className={classes.instructions}
        dangerouslySetInnerHTML={{
          __html: meal.instructions,
        }}
      ></main>
    </>
  );
};

export default MealDetailsPage;
