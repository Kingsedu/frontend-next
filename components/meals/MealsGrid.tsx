import React from "react";
import classes from "./meals.grid.module.css";
import MealItem from "./MealItem";
interface MealGridProps {
  meals: any[];
}
const MealsGrid = ({ meals }: MealGridProps) => {
  
  return (
    <ul className={classes.meals}>
      {meals.map((meal, idx) => (
        <li key={idx}>
          <MealItem {...meal} />
        </li>
      ))}
    </ul>
  );
};

export default MealsGrid;
