import { useEffect, useState } from "react";
import StoryCard from "../components/StoryCard";

const Stories = () => {
  const [stories, setStories] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("https://mxpertztestapi.onrender.com/api/sciencefiction")
      .then((res) => res.json())
      .then((data) => {
        setStories(data);
        setLoading(false);
      })
      .catch((err) => console.error(err));
  }, []);

  if (loading) return <h2>Loading...</h2>;

  return (
    <div className="container">
      <h1 className="title">Science Fiction Stories</h1>
      <div className="grid">
        {stories.map((story) => (
          <StoryCard key={story._id} data={story} />
        ))}
      </div>
    </div>
  );
};

export default Stories;