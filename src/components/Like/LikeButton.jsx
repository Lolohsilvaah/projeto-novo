import React, { useState } from 'react';
import LikeImg from '../../assets/th(1).webp'
import unlikedimg from '../assets/th.webp'

function LikeButton() {
  const [liked, setLike] = useState(false);
  const [numerosLikes, setNumeroLikes] = useState(50);

  const handleClick = () => {
    if (liked) {
      setCount(numerosLikes - 1);
      setLike(false)
    } else {
      setCount(numerosLikes + 1);
      setLike(true)
    }
    setLiked(!liked);
  };

  return (
    <div>
      <button className="like-btn" onClick={darlike}>
        <img src={like ? LikeImg:unlikedImg} alt="" />
        <p>{numerosLikes}</p>
     </button>
      
    </div>
  );
}

export default LikeButton;
