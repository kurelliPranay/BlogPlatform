import { Link } from "react-router-dom";

function PostCard({ post }) {
  return (
    <div className="bg-white rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 border border-gray-200 overflow-hidden">
      <div className="p-8">
        <h2 className="text-3xl font-bold text-gray-800 mb-4">
          {post.title}
        </h2>

        <p className="text-gray-600 mb-5">
          <span className="font-semibold text-gray-800">Author:</span>{" "}
          {post.author?.name || "Unknown"}
        </p>

        <p className="text-gray-700 leading-7 mb-8">
          {post.content.length > 180
            ? post.content.substring(0, 180) + "..."
            : post.content}
        </p>

        <Link to={`/post/${post._id}`}>
          <button className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-semibold transition duration-300">
            Read More →
          </button>
        </Link>
      </div>
    </div>
  );
}

export default PostCard;