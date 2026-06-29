import { useEffect, useState } from "react";
import API from "../services/api";
import PostCard from "../components/PostCard";

function MyPosts() {
  const [posts, setPosts] = useState([]);

  const user = JSON.parse(localStorage.getItem("user"));

  useEffect(() => {
    fetchPosts();
  }, []);

  const fetchPosts = async () => {
    try {
      const res = await API.get("/posts");

      const myPosts = res.data.filter(
        (post) => post.author?._id === user._id
      );

      setPosts(myPosts);
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-100 via-blue-50 to-slate-200 py-12">

      <div className="max-w-6xl mx-auto px-4">

        <div className="text-center mb-12">

          <div className="w-20 h-20 bg-blue-600 rounded-full text-white flex items-center justify-center text-4xl mx-auto shadow-lg mb-4">
            📝
          </div>

          <h1 className="text-5xl font-bold text-slate-800">
            My Posts
          </h1>

          <p className="text-gray-500 mt-3">
            Manage all the blogs you've created.
          </p>

        </div>

        {posts.length === 0 ? (
          <div className="bg-white rounded-3xl shadow-xl p-12 text-center">
            <h2 className="text-2xl font-semibold text-gray-600">
              You haven't created any blogs yet.
            </h2>
          </div>
        ) : (
          <div className="space-y-8">
            {posts.map((post) => (
              <PostCard key={post._id} post={post} />
            ))}
          </div>
        )}

      </div>

    </div>
  );
}

export default MyPosts;