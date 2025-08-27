import React, { useState, useContext, useEffect } from "react";
import AuthContext from "../context/AuthContext";
import api from "../utils/api";

const ProfileForm = () => {
  const { user, updateTokenAndUser } = useContext(AuthContext);

  const [formData, setFormData] = useState({
    name: "",
  });

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    if (user) {
      setFormData({
        name: user.name || "",
      });
    }
  }, [user]);

  const onChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");
    setError("");

    try {
      const response = await api.put("/user/profileUpdate", formData);
      const { token: newToken } = response.data;
      updateTokenAndUser(newToken);
      setMessage("Profile updated successfully!");
    } catch (err) {
      setError(err.response?.data?.message || "Failed to update profile.");
    } finally {
      setLoading(false);
    }
  };

  const { name } = formData;

  return (
    <form
      onSubmit={onSubmit}
      className="max-w-md mx-auto bg-white p-6 rounded-2xl shadow-md space-y-4"
    >
      {message && (
        <div className="text-green-600 font-medium bg-green-100 p-2 rounded">
          {message}
        </div>
      )}
      {error && (
        <div className="text-red-600 font-medium bg-red-100 p-2 rounded">
          {error}
        </div>
      )}

      <div className="flex flex-col space-y-1">
        <label htmlFor="name" className="text-gray-700 font-semibold">
          Full Name
        </label>
        <input
          type="text"
          id="name"
          name="name"
          className="border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          value={name}
          onChange={onChange}
          required
        />
      </div>

      <button
        type="submit"
        className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded-lg transition duration-200 disabled:opacity-50"
        disabled={loading}
      >
        {loading ? "Updating..." : "Save Changes"}
      </button>
    </form>
  );
};

export default ProfileForm;
