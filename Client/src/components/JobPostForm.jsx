// client/src/components/JobPostForm.js

import React, { useState, useEffect } from "react";
import api from "../utils/api";

const INITIAL_STATE = {
  title: "",
  description: "",
  location: "",
  jobType: "Full-Time",
  salaryRange: "",
};

const JobPostForm = ({ jobToEdit, onSuccess }) => {
  const [formData, setFormData] = useState(INITIAL_STATE);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  const isEditMode = Boolean(jobToEdit);

  useEffect(() => {
    if (isEditMode) {
      setFormData({
        title: jobToEdit.title || "",
        description: jobToEdit.description || "",
        location: jobToEdit.location || "",
        jobType: jobToEdit.jobType || "Full-Time",
        salaryRange: jobToEdit.salaryRange || "",
      });
    } else {
      setFormData(INITIAL_STATE);
    }
  }, [jobToEdit, isEditMode]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({ ...prevData, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError("");
    setMessage("");

    try {
      let response;
      if (isEditMode) {
        response = await api.put(`/jobs/updateJob/${jobToEdit._id}`, formData);
        setMessage("Job updated successfully!");
      } else {
        response = await api.post("/jobs/createJob", formData);
        console.log(response.data);
        setMessage("Job created successfully!");
      }

      if (onSuccess) {
        onSuccess(response.data.data);
      }

      if (!isEditMode) {
        setFormData(INITIAL_STATE);
      }
    } catch (err) {
      setError(
        err.response?.data?.message || "An error occurred. Please try again."
      );
      console.log(
        "Error submitting job form:",
        err.response?.data?.message || err.message
      );
    } finally {
      setIsLoading(false);
    }
  };

  const { title, description, location, jobType, salaryRange } = formData;

  return (
    <form
      onSubmit={handleSubmit}
      className="max-w-lg mx-auto p-4 shadow-md mt-4"
    >
      {error && <div className="text-red-600 mb-4">{error}</div>}
      {message && <div className="text-green-600 mb-4">{message}</div>}

      <div className="mb-4">
        <label htmlFor="title" className="block text-sm font-bold mb-2">
          Job Title
        </label>
        <input
          type="text"
          name="title"
          id="title"
          value={title}
          onChange={handleChange}
          className="block w-full p-2 border border-gray-300 rounded"
          required
        />
      </div>

      <div className="mb-4">
        <label htmlFor="description" className="block text-sm font-bold mb-2">
          Job Description
        </label>
        <textarea
          name="description"
          id="description"
          value={description}
          onChange={handleChange}
          className="block w-full p-2 border border-gray-300 rounded"
          rows="5"
          required
        />
      </div>

      <div className="mb-4">
        <label htmlFor="location" className="block text-sm font-bold mb-2">
          Location
        </label>
        <input
          type="text"
          name="location"
          id="location"
          value={location}
          onChange={handleChange}
          className="block w-full p-2 border border-gray-300 rounded"
          required
        />
      </div>

      <div className="mb-4">
        <label htmlFor="jobType" className="block text-sm font-bold mb-2">
          Job Type
        </label>
        <select
          name="jobType"
          id="jobType"
          value={jobType}
          onChange={handleChange}
          className="block w-full p-2 border border-gray-300 rounded"
          required
        >
          <option value="Full-Time">Full-Time</option>
          <option value="Part-Time">Part-Time</option>
          <option value="Contract">Contract</option>
          <option value="Internship">Internship</option>
        </select>
      </div>

      <div className="mb-4">
        <label htmlFor="salaryRange" className="block text-sm font-bold mb-2">
          Salary Range
        </label>
        <input
          type="text"
          name="salaryRange"
          id="salaryRange"
          value={salaryRange}
          onChange={handleChange}
          className="block w-full p-2 border border-gray-300 rounded"
        />
      </div>

      <button
        type="submit"
        className={`w-full p-2 text-white rounded ${
          isLoading
            ? "bg-gray-400 cursor-not-allowed"
            : "bg-blue-500 hover:bg-blue-700"
        }`}
        disabled={isLoading}
      >
        {isLoading ? "Submitting..." : isEditMode ? "Update Job" : "Create Job"}
      </button>
    </form>
  );
};

export default JobPostForm;
