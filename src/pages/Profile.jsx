
import { useState } from "react";

function Profile() {
  const [profile, setProfile] = useState(() => {
    const saved = localStorage.getItem("quickbite-profile");

    return saved
      ? JSON.parse(saved)
      : {
          name: "",
          email: "",
          phone: "",
          address: "",
          city: "",
          pincode: "",
        };
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    setProfile((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    localStorage.setItem(
      "quickbite-profile",
      JSON.stringify(profile)
    );

    alert("Profile saved successfully!");
  };

  return (
    <main className="min-h-screen w-full bg-gray-50 px-4 md:px-8 py-10">

      <div className="w-full max-w-5xl mx-auto">

        {/* Heading */}
        <div className="mb-8">
          <p className="text-orange-500 font-semibold">
            MY ACCOUNT
          </p>

          <h1 className="text-3xl md:text-4xl font-extrabold text-gray-900 mt-2">
            My Profile
          </h1>

          <p className="text-gray-500 mt-2">
            Manage your personal information and delivery details.
          </p>
        </div>

        {/* Profile Card */}
        <div className="bg-white rounded-3xl shadow-md overflow-hidden">

          {/* Profile Header */}
          <div className="bg-gradient-to-r from-orange-500 to-red-500 p-8 text-white">

            <div className="flex items-center gap-5">

              <div className="w-20 h-20 rounded-full bg-white text-orange-500 flex items-center justify-center text-4xl font-bold">
                {profile.name
                  ? profile.name.charAt(0).toUpperCase()
                  : "👤"}
              </div>

              <div>
                <h2 className="text-2xl font-bold">
                  {profile.name || "Your Name"}
                </h2>

                <p className="text-orange-100">
                  QuickBite Customer
                </p>
              </div>

            </div>
          </div>

          {/* Profile Form */}
          <form onSubmit={handleSubmit} className="p-6 md:p-10">

            <h3 className="text-xl font-bold text-gray-900 mb-6">
              Personal Information
            </h3>

            <div className="grid md:grid-cols-2 gap-6">

              <div>
                <label className="block font-semibold text-gray-700 mb-2">
                  Full Name
                </label>

                <input
                  type="text"
                  name="name"
                  value={profile.name}
                  onChange={handleChange}
                  placeholder="Enter your full name"
                  required
                  className="w-full border border-gray-300 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-orange-400"
                />
              </div>

              <div>
                <label className="block font-semibold text-gray-700 mb-2">
                  Email Address
                </label>

                <input
                  type="email"
                  name="email"
                  value={profile.email}
                  onChange={handleChange}
                  placeholder="Enter your email"
                  className="w-full border border-gray-300 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-orange-400"
                />
              </div>

              <div>
                <label className="block font-semibold text-gray-700 mb-2">
                  Mobile Number
                </label>

                <input
                  type="tel"
                  name="phone"
                  value={profile.phone}
                  onChange={handleChange}
                  placeholder="Enter mobile number"
                  className="w-full border border-gray-300 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-orange-400"
                />
              </div>

              <div>
                <label className="block font-semibold text-gray-700 mb-2">
                  City
                </label>

                <input
                  type="text"
                  name="city"
                  value={profile.city}
                  onChange={handleChange}
                  placeholder="Enter your city"
                  className="w-full border border-gray-300 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-orange-400"
                />
              </div>

              <div>
                <label className="block font-semibold text-gray-700 mb-2">
                  Delivery Address
                </label>

                <input
                  type="text"
                  name="address"
                  value={profile.address}
                  onChange={handleChange}
                  placeholder="Enter your address"
                  className="w-full border border-gray-300 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-orange-400"
                />
              </div>

              <div>
                <label className="block font-semibold text-gray-700 mb-2">
                  PIN Code
                </label>

                <input
                  type="text"
                  name="pincode"
                  value={profile.pincode}
                  onChange={handleChange}
                  placeholder="Enter PIN code"
                  className="w-full border border-gray-300 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-orange-400"
                />
              </div>

            </div>

            <div className="mt-8 flex justify-end">
              <button
                type="submit"
                className="bg-orange-500 text-white px-8 py-3 rounded-xl font-bold hover:bg-orange-600 transition"
              >
                Save Profile
              </button>
            </div>

          </form>
        </div>

      </div>
    </main>
  );
}

export default Profile;
