// client/src/components/MyJobsList.js

import React from "react";
import { Link } from "react-router-dom";

const MyJobsList = ({ jobs, onEdit, onDelete }) => {
  if (jobs.length === 0) {
    return (
      <p className="text-center mt-8 p-4 bg-gray-100 rounded-lg text-gray-600">
        You have not posted any jobs yet. Use the form above to create one!
      </p>
    );
  }

  return (
    <div className="mt-6 flex flex-col gap-4">
      {jobs.map((job) => (
        <div
          key={job._id}
          className="bg-white border border-gray-200 rounded-lg p-4 flex justify-between items-center hover:shadow-md transition-shadow"
        >
          <div className="flex-grow">
            <h4 className="text-lg font-medium text-gray-800">{job.title}</h4>
            <p className="text-gray-600">
              <span>{job.location}</span> | <span>{job.jobType}</span>
            </p>
          </div>
          <div className="flex gap-3 flex-shrink-0">
            {/* <button className="py-2 px-4 bg-green-600 hover:bg-green-700 text-white rounded-lg">
              View Applicants
            </button> */}

            <Link
              to={`/dashboard/applicants/job/${job._id}`}
              // Use Link to navigate to the applicants page
              className="py-2 px-4 bg-green-600 hover:bg-green-700 text-white rounded-lg"
            >
              View Applicants
            </Link>

            <button
              onClick={() => onEdit(job)} // Pass the job to edit
              className="py-2 px-4 bg-blue-500 hover:bg-blue-600 text-white rounded-lg"
            >
              Edit
            </button>
            <button
              onClick={() => onDelete(job._id)}
              className="py-2 px-4 bg-red-600 hover:bg-red-700 text-white rounded-lg"
            >
              Delete
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default MyJobsList;
