import { useState } from "react";
import API from "../api/axios";
import { useNavigate } from "react-router-dom";

const CreatePost = () => {
  const [form, setForm] = useState({ title: "", body: "" });
  const navigate = useNavigate();

  const submitHandler = async (e) => {
    e.preventDefault();
    await API.post("/posts", form);
    navigate("/");
  };

  return (
    <form onSubmit={submitHandler}>
      <h2>Create Post</h2>
      <input placeholder="Title" onChange={(e) => setForm({ ...form, title: e.target.value })}/>
      <textarea placeholder="Body" onChange={(e) => setForm({ ...form, body: e.target.value })}/>
      <button>Create</button>
    </form>
  );
};

export default CreatePost;
