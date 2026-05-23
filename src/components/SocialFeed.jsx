import React from "react";
import "./SocialFeed.css";

const posts = [
  {
    title: "Crunchy Moments",
    caption: "Our latest makhana reel — healthy snacking meets celebration.",
    media: "https://images.unsplash.com/photo-1518976024611-488f5d4f43f3?auto=format&fit=crop&w=900&q=80",
    badge: "Reel",
  },
  {
    title: "Flavor Parade",
    caption: "Watch how we create our signature makhana flavors.",
    media: "https://images.unsplash.com/photo-1516684669134-de6c60b9b215?auto=format&fit=crop&w=900&q=80",
    badge: "Vibe",
  },
  {
    title: "Snack Time",
    caption: "Short clip from our fans enjoying every bite.",
    media: "https://images.unsplash.com/photo-1518806118471-f28b20a1d79d?auto=format&fit=crop&w=900&q=80",
    badge: "Snack",
  },
];

function SocialFeed() {
  const handleUploadClick = () => {
    alert("Upload coming soon! Share your snack reel and tag us.");
  };

  return (
    <section className="social-feed">
      <div className="social-feed__header">
        <p className="social-feed__eyebrow">On the 'Gram</p>
        <h2 className="social-feed__title">Snack stories from the squad</h2>
        <p className="social-feed__description">
          From study breaks to gym fuel, see how young creators keep it healthy and hype with every crunch.
        </p>
      </div>

      <div className="social-feed__grid">
        {posts.map((post) => (
          <article className="social-post" key={post.title}>
            <div className="social-post__media">
              <img src={post.media} alt={post.title} />
              <div className="social-post__badge">{post.badge}</div>
            </div>
            <div className="social-post__body">
              <h3>{post.title}</h3>
              <p>{post.caption}</p>
            </div>
          </article>
        ))}
      </div>

      <div className="social-feed__upload">
        <button className="social-feed__upload-btn" onClick={handleUploadClick}>Upload Your Reel</button>
        <p className="social-feed__upload-text">Post a short video or clip to show how you enjoy our makhana.</p>
      </div>
    </section>
  );
}

export default SocialFeed;
