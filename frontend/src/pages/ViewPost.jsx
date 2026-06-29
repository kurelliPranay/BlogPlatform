import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import API from "../services/api";
import toast from "react-hot-toast";

function ViewPost() {
  const { id } = useParams();
  const navigate = useNavigate();

  const user = JSON.parse(localStorage.getItem("user"));

  const [post, setPost] = useState(null);
  const [comments, setComments] = useState([]);
  const [text, setText] = useState("");

  useEffect(() => {
    fetchPost();
    fetchComments();
  }, []);

  const fetchPost = async () => {
    try {
      const res = await API.get(`/posts/${id}`);
      setPost(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  const fetchComments = async () => {
    try {
      const res = await API.get(`/comments/${id}`);
      setComments(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  const addComment = async () => {
    if (!text.trim()) return;

    try {
      await API.post("/comments", {
        text,
        post: id,
      });

      setText("");
      fetchComments();
    } catch (err) {
      toast.error("Please login to comment");
    }
  };

  const deletePost = async () => {
    if (!window.confirm("Delete this post?")) return;

    try {
      await API.delete(`/posts/${id}`);
      toast.success("Post Deleted 🗑️");

setTimeout(() => {
  navigate("/");
}, 1000);
      
    } catch (err) {
      toast.error(err.response?.data?.message || "Unable to delete");
    }
  };

  if (!post) {
    return (
      <div className="min-h-screen flex items-center justify-center text-2xl font-semibold">
        Loading...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-100 py-10 px-4">
      <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-xl p-8">

        <h1 className="text-4xl font-bold text-slate-800 mb-4">
          {post.title}
        </h1>

        <p className="text-gray-500 mb-6">
          By <span className="font-semibold">{post.author?.name || "Unknown"}</span>
        </p>

        {user && user._id === post.author?._id && (
          <div className="flex gap-4 mb-8">
            <Link to={`/edit/${post._id}`}>
              <button className="bg-yellow-500 hover:bg-yellow-600 text-white px-5 py-2 rounded-lg transition">
                Edit
              </button>
            </Link>

            <button
              onClick={deletePost}
              className="bg-red-600 hover:bg-red-700 text-white px-5 py-2 rounded-lg transition"
            >
              Delete
            </button>
          </div>
        )}

        <div className="prose max-w-none text-gray-700 leading-8 mb-10 whitespace-pre-wrap">
          {post.content}
        </div>

        <hr className="my-8" />

        <h2 className="text-2xl font-bold mb-4">
          Comments
        </h2>

        <textarea
          rows="4"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Write a comment..."
          className="w-full border border-gray-300 rounded-lg p-4 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />

        <button
          onClick={addComment}
          className="mt-4 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg transition"
        >
          Add Comment
        </button>

        <div className="mt-8 space-y-4">
          {comments.length === 0 ? (
            <div className="bg-gray-100 rounded-lg p-6 text-center text-gray-500">
              No comments yet.
            </div>
          ) : (
            comments.map((comment) => (
              <div
                key={comment._id}
                className="bg-gray-50 border border-gray-200 rounded-xl p-5"
              >
                <h3 className="font-semibold text-slate-800">
                  {comment.user?.name}
                </h3>

                <p className="text-gray-700 mt-2">
                  {comment.text}
                </p>
              </div>
            ))
          )}
        </div>

      </div>
    </div>
  );
}

export default ViewPost;