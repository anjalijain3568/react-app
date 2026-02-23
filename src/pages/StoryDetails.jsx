import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import Tabs from "../components/Tabs";

const StoryDetails = () => {
  const { id } = useParams();
  const [story, setStory] = useState(null);

  useEffect(() => {
    fetch(`https://mxpertztestapi.onrender.com/api/sciencefiction/${id}`)
      .then((res) => res.json())
      .then((data) => setStory(data))
      .catch((err) => console.error(err));
  }, [id]);

  if (!story) return <h2>Loading...</h2>;

  return (
    <div className="details-container">
      <h1>{story?.Title}</h1>
      <img
        src={`https://ik.imagekit.io/dev24/${story?.Image}`}
        alt={story?.Title}
        className="details-image"
      />
      <Tabs story={story} />
    </div>
  );
};

export default StoryDetails;