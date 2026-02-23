import { useNavigate } from "react-router-dom";

const StoryCard = ({ data }) => {
  const navigate = useNavigate();

  return (
    <div className="card" onClick={() => navigate(`/story/${data._id}`)}>
      <img
        src={`https://ik.imagekit.io/dev24/${data?.Image}`}
        alt={data?.Title}
      />
      <div className="card-content">
        <h3>{data?.Title}</h3>
        <p>{data?.ShortDescription}</p>
      </div>
    </div>
  );
};

export default StoryCard;