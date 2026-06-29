import { useEffect, useState } from "react";
import API from "../services/api";
import PostCard from "../components/PostCard";
import toast from "react-hot-toast";

function Home() {
  const [posts, setPosts] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    getPosts();
  }, []);

  const getPosts = async () => {
    try {
      const res = await API.get("/posts");
      setPosts(res.data);
    } catch (err) {
      console.log(err);
      toast.error("Unable to fetch posts.");
    }
  };

  const filteredPosts = posts.filter((post) => {
    const query = search.toLowerCase();

    return (
      post.title.toLowerCase().includes(query) ||
      post.content.toLowerCase().includes(query) ||
      post.author?.name?.toLowerCase().includes(query)
    );
  });

  return (
    <div className="min-h-screen bg-slate-100">

      {/* Hero */}
      <div className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white py-16">
        <div className="max-w-7xl mx-auto px-6">

          <h1 className="text-5xl font-bold mb-4">
            Welcome to Blog Platform
          </h1>

          <p className="text-xl text-blue-100 max-w-2xl">
            Discover amazing blogs, share your ideas, and connect through writing.
          </p>

        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-6 py-12">

        <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-5 mb-8">

          <h2 className="text-3xl font-bold text-gray-800">
            Latest Blogs
          </h2>

          <input
            type="text"
            placeholder="🔍 Search blogs..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full md:w-96 border border-gray-300 rounded-xl px-5 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />

        </div>

        {filteredPosts.length === 0 ? (
          <div className="bg-white rounded-2xl shadow-md p-10 text-center">
            <h2 className="text-2xl font-semibold text-gray-500">
              No blogs found.
            </h2>
          </div>
        ) : (
          <div className="grid gap-8">
            {filteredPosts.map((post) => (
              <PostCard key={post._id} post={post} />
            ))}
          </div>
        )}

      </div>

    </div>
  );
}

export default Home;