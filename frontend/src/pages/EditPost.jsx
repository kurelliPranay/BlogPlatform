import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import API from "../services/api";

function EditPost() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  useEffect(() => {
    fetchPost();
  }, []);

  const fetchPost = async () => {
    try {
      const res = await API.get(`/posts/${id}`);
      setTitle(res.data.title);
      setContent(res.data.content);
    } catch (err) {
      console.log(err);
    }
  };

  const updatePost = async (e) => {
    e.preventDefault();

    try {
      await API.put(`/posts/${id}`, {
        title,
        content,
      });

     toast.success("Blog Updated ✨");

setTimeout(() => {
  navigate(`/post/${id}`);
}, 1000);
    } catch (err) {
      console.log(err.response);

toast.error(err.response?.data?.message || "Unable to update post");
    }
  };

  return (
    <div className="min-h-screen bg-slate-100 py-10 px-4">
      <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-xl p-8">
        <h1 className="text-4xl font-bold text-slate-800 mb-2">
          Edit Blog
        </h1>

        <p className="text-gray-500 mb-8">
          Update your blog post.
        </p>

        <form onSubmit={updatePost} className="space-y-6">
          <div>
            <label className="block mb-2 font-medium">
              Blog Title
            </label>

            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full border rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="block mb-2 font-medium">
              Blog Content
            </label>

            <textarea
              rows="12"
              value={content}
              onChange={(e) => setContent(e.target.value)}
              className="w-full border rounded-lg px-4 py-3 resize-none focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <button
            type="submit"
            className="bg-green-600 hover:bg-green-700 text-white px-8 py-3 rounded-lg font-semibold transition"
          >
            Update Blog
          </button>
        </form>
      </div>
    </div>
  );
}

export default EditPost;