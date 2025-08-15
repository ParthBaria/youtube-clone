import React from "react";
import { Link } from "react-router-dom";
import thumbnail1 from "../../assets/thumbnail1.png";
import thumbnail2 from "../../assets/thumbnail2.png";
import thumbnail3 from "../../assets/thumbnail3.png";
import thumbnail4 from "../../assets/thumbnail4.png";
import thumbnail5 from "../../assets/thumbnail5.png";
import thumbnail6 from "../../assets/thumbnail6.png";
import thumbnail7 from "../../assets/thumbnail7.png";
import thumbnail8 from "../../assets/thumbnail8.png";
import "./Feed.css";
const Feed = () => {
  return (
    <div className="feed">
      <Link to={`video/20/324`} className="card">
        <img src={thumbnail1} alt="" />
        <h2>Best channel to subscribed</h2>
        <h3>greatStack</h3>
        <p>15k &bull; 2 days ago</p>
      </Link>
      <Link to={`video/20/324`} className="card">
        <img src={thumbnail2} alt="" />
        <h2>Best channel to subscribed</h2>
        <h3>greatStack</h3>
        <p>15k &bull; 2 days ago</p>
      </Link>
      <Link to={`video/20/324`} className="card">
        <img src={thumbnail3} alt="" />
        <h2>Best channel to subscribed</h2>
        <h3>greatStack</h3>
        <p>15k &bull; 2 days ago</p>
      </Link>
      <Link to={`video/20/324`} className="card">
        <img src={thumbnail4} alt="" />
        <h2>Best channel to subscribed</h2>
        <h3>greatStack</h3>
        <p>15k &bull; 2 days ago</p>
      </Link>
      <Link to={`video/20/324`} className="card">
        <img src={thumbnail5} alt="" />
        <h2>Best channel to subscribed</h2>
        <h3>greatStack</h3>
        <p>15k &bull; 2 days ago</p>
      </Link>
      
    </div>
  );
};

export default Feed;
