import React from "react";
import video from "../../assets/video.mp4";
import like from "../../assets/like.png";
import dislike from "../../assets/dislike.png";
import share from "../../assets/share.png";
import save from "../../assets/save.png";
import jack from "../../assets/jack.png";
import user_profile from "../../assets/user_profile.jpg";

import "./PlayVideo.css";
const PlayVideo = () => {
  return (
    <div className="play-video">
      <video src={video} controls autoPlay muted />
      <h3>Best Youtube channel to learn web development</h3>
      <div className="play-video-info">
        <p>1234 views &bull; 2 days ago</p>
        <div className="">
          <span>
            <img src={like} alt="" />
            125
          </span>
          <span>
            <img src={dislike} alt="" />
            15
          </span>
          <span>
            <img src={share} alt="" />
            Share
          </span>
          <span>
            <img src={save} alt="" />
            Save
          </span>
        </div>
      </div>
      <hr />
      <div className="publisher">
        <img src={jack} alt="" />
        <div className="">
          <p>DOnt push</p>
          <span>1M subs</span>
        </div>
        <button>Subscribe</button>
      </div>
      <div className="vid-description">
        <p>Channel that makes lerans easy</p>
        <p>Subscribe for grate con</p>
        <hr />
        <h4>130 comments</h4>
        <div className="comment">
          <img src={user_profile} alt="" />
          <div>
            <h3>
              Jack Nicosen <span>1 day ago</span>
            </h3>
            <p>
              Lorem, ipsum dolor sit amet consectetur adipisicing elit.
              Similique sint officia voluptatem minima quos explicabo placeat,
              exercitationem facere praesentium commodi laborum, harum omnis?
              Itaque illum earum sapient\?
            </p>
            <div className="comment-action">
                <img src={like} alt="" />
                <span>244</span>
                <img src={dislike} alt="" />
            </div>
          </div>
        </div>
        <div className="comment">
          <img src={user_profile} alt="" />
          <div>
            <h3>
              Jack Nicosen <span>1 day ago</span>
            </h3>
            <p>
              Lorem, ipsum dolor sit amet consectetur adipisicing elit.
              Similique sint officia voluptatem minima quos explicabo placeat,
              exercitationem facere praesentium commodi laborum, harum omnis?
              Itaque illum earum sapient\?
            </p>
            <div className="comment-action">
                <img src={like} alt="" />
                <span>244</span>
                <img src={dislike} alt="" />
            </div>
          </div>
        </div>
        <div className="comment">
          <img src={user_profile} alt="" />
          <div>
            <h3>
              Jack Nicosen <span>1 day ago</span>
            </h3>
            <p>
              Lorem, ipsum dolor sit amet consectetur adipisicing elit.
              Similique sint officia voluptatem minima quos explicabo placeat,
              exercitationem facere praesentium commodi laborum, harum omnis?
              Itaque illum earum sapient\?
            </p>
            <div className="comment-action">
                <img src={like} alt="" />
                <span>244</span>
                <img src={dislike} alt="" />
            </div>
          </div>
        </div>
        <div className="comment">
          <img src={user_profile} alt="" />
          <div>
            <h3>
              Jack Nicosen <span>1 day ago</span>
            </h3>
            <p>
              Lorem, ipsum dolor sit amet consectetur adipisicing elit.
              Similique sint officia voluptatem minima quos explicabo placeat,
              exercitationem facere praesentium commodi laborum, harum omnis?
              Itaque illum earum sapient\?
            </p>
            <div className="comment-action">
                <img src={like} alt="" />
                <span>244</span>
                <img src={dislike} alt="" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PlayVideo;
