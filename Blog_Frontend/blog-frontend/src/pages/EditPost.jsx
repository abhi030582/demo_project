import { useState, useEffect } from "react";
import API from "../api/axios";
import { useParams, useNavigate } from "react-router-dom";

const EditPost = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [form, setForm] = useState({ title: "", body: "" });

  useEffect(() => {
    API.get(`/posts/${id}`).then((res) => {
      setForm({ title: res.data.title, body: res.data.body });
    });
  }, []);

  const submitHandler = async (e) => {
    e.preventDefault();
    await API.put(`/posts/${id}`, form);
    navigate(`/post/${id}`);
  };

  return (
    <form onSubmit={submitHandler}>
      <h2>Edit Post</h2>
      <input value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} />
      <textarea value={form.body} onChange={(e) => setForm({ ...form, body: e.target.value })} />
      <button>Update</button>
    </form>
  );
};

export default EditPost;
