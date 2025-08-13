"use client";
//? Error js must be a client
export default function ErrorMeals({ error }: { error: Error }) {
  return (
    <main className="error">
      <h1>An Error occured to Fetch meals!</h1>
      <p>Failed to fetch meals details try again later</p>
    </main>
  );
}
