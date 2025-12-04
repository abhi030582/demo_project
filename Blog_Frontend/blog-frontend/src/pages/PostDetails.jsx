import { useEffect, useState, useContext } from "react";
import API from "../api/axios";
import { useParams, Link, useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";

const PostDetails = () => {
  const { id } = useParams();
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();

  const [post, setPost] = useState(null);
  const [comment, setComment] = useState("");

  const fetchPost = async () => {
    const res = await API.get(`/posts/${id}`);
    setPost(res.data);
  };

  useEffect(() => {
    fetchPost();
  }, []);

  const addComment = async () => {
    await API.post(`/posts/${id}/comments`, { content: comment });
    setComment("");
    fetchPost();
  };

  const deletePost = async () => {
    await API.delete(`/posts/${id}`);
    navigate("/");
  };

  if (!post) return <p>Loading...</p>;

  return (
    <>
      <h2>{post.title}</h2>
      <p>{post.body}</p>

      {user && user._id === post.author._id && (
        <>
          <Link to={`/edit/${post._id}`}>Edit</Link>
          <button onClick={deletePost}>Delete</button>
        </>
      )}

      <h3>Comments</h3>
      {post.comments.map((c) => (
        <p key={c._id}><strong>{c.user.name}:</strong> {c.content}</p>
      ))}

      {user && (
        <>
          <textarea value={comment} onChange={(e) => setComment(e.target.value)} />
          <button onClick={addComment}>Add Comment</button>
        </>
      )}
    </>
  );
};

export default PostDetails;
