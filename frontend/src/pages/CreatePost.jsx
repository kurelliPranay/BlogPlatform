import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";

function CreatePost() {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  const navigate = useNavigate();

  const createPost = async (e) => {
    e.preventDefault();

    if (!title || !content) {
      toast.error("Please fill all fields");
      return;
    }

    try {
      await API.post("/posts", {
        title,
        content,
      });

     toast.success("Blog Published 🚀");

setTimeout(() => {
  navigate("/");
}, 1000);
    } catch (err) {
      toast.error(err.response?.data?.message || "Unable to create post");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-100 via-blue-50 to-slate-200 py-12 px-4">

      <div className="max-w-4xl mx-auto bg-white rounded-3xl shadow-2xl p-10">

        <div className="text-center mb-10">

          <div className="w-20 h-20 bg-blue-600 text-white rounded-full flex items-center justify-center text-4xl mx-auto shadow-lg mb-4">
            ✍️
          </div>

          <h1 className="text-4xl font-bold text-slate-800">
            Create New Blog
          </h1>

          <p className="text-gray-500 mt-2">
            Share your thoughts with the world.
          </p>

        </div>

        <form onSubmit={createPost} className="space-y-6">

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Blog Title
            </label>

            <input
              type="text"
              placeholder="Enter Blog Title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full rounded-xl border border-gray-300 px-5 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Blog Content
            </label>

            <textarea
              rows="12"
              placeholder="Write your blog here..."
              value={content}
              onChange={(e) => setContent(e.target.value)}
              className="w-full rounded-xl border border-gray-300 px-5 py-4 resize-none focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-700 hover:scale-[1.02] active:scale-95 transition duration-300 text-white py-4 rounded-xl font-semibold shadow-lg"
          >
            Publish Blog 🚀
          </button>

        </form>

      </div>

    </div>
  );
}

export default CreatePost;