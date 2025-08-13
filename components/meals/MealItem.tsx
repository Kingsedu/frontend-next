import React from "react";
import Link from "next/link";
import Image from "next/image";
import classes from "./meal-item.module.css";
interface MealItemProps {
  title: string;
  slug: string;
  image: string;
  summary: string;
  creator: string;
}
const MealItem = ({ title, slug, image, summary, creator }: MealItemProps) => {
  // console.log(title, slug, image, summary, creator);
  console.log(image);
  return (
    <article className={classes.meal}>
      <header>
        <Image
          src={image}
          alt={title}
          width={700}
          height={400}
          className="object-cover w-full"
        />
        <div className={classes.headerText}>
          <h2>{title}</h2>
          <p>by {creator}</p>
        </div>
      </header>
      <div className={classes.context}>
        <p className={classes.summary}>{summary}</p>
        <div className={classes.actions}>
          <Link href={`/meals/${slug}`}>button</Link>
        </div>
      </div>
    </article>
  );
};

export default MealItem;
