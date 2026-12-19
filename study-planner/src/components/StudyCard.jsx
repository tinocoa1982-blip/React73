import "./StudyCard.css";

export default function StudyCard() {
  const activity = "Coding";

  return (
    <article id="activities">
      <p className="category">{activity}</p>
    </article>
  );
}