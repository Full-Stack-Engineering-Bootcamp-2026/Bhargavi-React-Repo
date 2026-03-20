import { useState } from "react";

function LikeButton() {
  const [likes, setLikes] = useState(0);

  const handleLike = () => {
    setLikes(prev => prev + 1);
  };

  const handleReset = () => {
    setLikes(0);
  };

  const handleDislike = ()=>{
    setLikes(prev => (prev > 0 ? prev - 1 : 0));
  }

  const isPopular = likes > 10;
  return (
    <div style={{ textAlign: "center", marginTop: "20px" }}>
      <button
        onClick={handleLike}
        style={{ backgroundColor: isPopular ? "darkblue" : "lightblue" }}
      >
        Like
      </button>


      <button
        onClick={handleDislike}
        style={{ margin: "20px", backgroundColor: "skyblue" }}
      >
        Dislike
      </button>

      <button onClick={handleReset} style={{ marginTop: "20px", backgroundColor: "skyblue" }}>
        Reset
      </button>

      <p>
        {likes} {likes === 1 ? "Like" : "Likes"}
      </p>
    </div>
  );
}

export default LikeButton;