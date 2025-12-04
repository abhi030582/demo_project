import { useEffect, useState } from "react";
import API from "../api/axios";
import { Link } from "react-router-dom";

const Home = () => {
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    API.get("/posts").then((res) => setPosts(res.data));
  }, []);

  return (
    <>
      <h2>All Posts</h2>
      {posts.map((p) => (
        <div key={p._id} style={{ marginBottom: "20px" }}>
          <h3>{p.title}</h3>
          <p>{p.body.slice(0, 100)}...</p>
          <Link to={`/post/${p._id}`}>Read More</Link>
        </div>
      ))}
    </>
  );
};

export default Home;
