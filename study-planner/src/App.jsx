import Header from "./components/Header";
import StudyCard from "./components/StudyCard";
import Footer from "./components/Footer";

export default function App() {
  const course = "FSDI 107";

  return (
    <div>
      <Header />
      <p>Course: {course}</p>
      <StudyCard />
      <Footer />
    </div>
  );
}