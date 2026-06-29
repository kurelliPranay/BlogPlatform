function Profile() {
  const user = JSON.parse(localStorage.getItem("user"));

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-100 via-blue-50 to-slate-200 py-12">

      <div className="max-w-2xl mx-auto bg-white rounded-3xl shadow-2xl p-10">

        <div className="text-center">

          <div className="w-28 h-28 bg-blue-600 rounded-full mx-auto flex items-center justify-center text-5xl text-white shadow-lg">
            👤
          </div>

          <h1 className="text-4xl font-bold text-slate-800 mt-6">
            My Profile
          </h1>

          <p className="text-gray-500 mt-2">
            Your account information
          </p>

        </div>

        <div className="mt-10 space-y-6">

          <div className="bg-slate-100 rounded-xl p-5">
            <p className="text-gray-500 text-sm">Full Name</p>

            <h2 className="text-2xl font-semibold">
              {user?.name}
            </h2>
          </div>

          <div className="bg-slate-100 rounded-xl p-5">
            <p className="text-gray-500 text-sm">Email Address</p>

            <h2 className="text-xl font-semibold">
              {user?.email}
            </h2>
          </div>

          <div className="bg-slate-100 rounded-xl p-5">
            <p className="text-gray-500 text-sm">User ID</p>

            <p className="break-all text-gray-700">
              {user?._id}
            </p>
          </div>

        </div>

      </div>

    </div>
  );
}

export default Profile;