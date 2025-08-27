//useParams is used in this page.....

// client/src/pages/JobDetailPage.js

import React, { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import api from "../utils/api";

const JobDetailPage = () => {
  const { id } = useParams();
  const [job, setJob] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchJobDetails = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await api.get(`/jobs/${id}`);
      setJob(response.data.data);
    } catch (err) {
      console.error("Failed to fetch job details:", err);
      setError("Job not found or an error occurred.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchJobDetails();
  }, [id]);

  if (loading) {
    return (
      <div className="text-center text-lg py-16 text-gray-600">
        Loading job details...
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-center text-lg py-16 text-red-600">{error}</div>
    );
  }

  if (!job) {
    return (
      <div className="text-center text-lg py-16 text-gray-600">
        Job details could not be found.
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto p-6 mt-8 bg-white rounded-lg shadow-md">
      <div className="flex justify-between items-start border-b pb-4 mb-6">
        <div>
          <h1 className="text-3xl font-bold mb-2">{job.title}</h1>
          <Link
            to={`/company/${job.company._id}`}
            className="text-lg text-blue-600 hover:underline"
          >
            {job.company.companyName}
          </Link>
          <p className="text-gray-600">{job.location}</p>
        </div>
        <div>
          <button className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded">
            Apply Now
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <h2 className="text-2xl font-bold mb-4">Job Description</h2>
          <div dangerouslySetInnerHTML={{ __html: job.description }} />
        </div>
        <div>
          <div className="bg-gray-100 p-4 rounded-lg mb-4">
            <h3 className="text-lg font-bold mb-2 border-b pb-2">
              Job Summary
            </h3>
            <p>
              <strong>Job Type:</strong> {job.jobType}
            </p>
            {/* {job.salaryRange && <p><strong>Salary:</strong> {job.salaryRange.min.toLocaleDateString()}</p>} */}
            <p>
              <strong>Posted:</strong>{" "}
              {new Date(job.createdAt).toLocaleDateString()}
            </p>
          </div>
          <div className="bg-gray-100 p-4 rounded-lg">
            <h3 className="text-lg font-bold mb-2 border-b pb-2">
              About {job.company.companyName}
            </h3>
            <p>{job.company.description}</p>
            <a
              href={job.company.website}
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600 hover:underline mt-4 inline-block"
            >
              Visit Website
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default JobDetailPage;
