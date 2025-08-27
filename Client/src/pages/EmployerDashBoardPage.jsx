// // client/src/pages/EmployerDashboardPage.js

// import React, { useContext } from "react";
// import AuthContext from "../context/AuthContext";
// import JobPostForm from "../components/JobPostForm";
// const EmployerDashboardPage = () => {
//   const { user } = useContext(AuthContext);

//   if (!user) {
//     return <p>Loading...</p>;
//   }

//   const handleJobCreated = (newJob) => {
//     console.log("A new job was created :", newJob); // This is where you would handle the new job creation, e.g., updating state or making an API call
//   };

//   return (
//     <div className="max-w-7xl mx-auto p-4 md:p-6 lg:p-8 mt-4">
//       <header className="bg-gray-100 p-4 md:p-6 rounded-lg mb-6 text-center">
//         <h1 className="text-3xl font-bold mb-2">Employer Dashboard</h1>
//         <p className="text-lg">
//           Welcome, {user.name}! Manage your company profile and job postings
//           here.
//         </p>
//       </header>

//       <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
//         <section className="bg-white p-4 md:p-6 rounded-lg shadow-md">
//           {/* <h2 className="text-2xl font-bold mb-2">My Job Postings</h2>
//           <p className="mb-4">
//             You'll create, edit, and manage your job listings here.
//           </p> */}
//           {/* JobPostForm and MyJobsList will go here */}
//           <h2>Create a New Job Posting</h2>
//           {/*
// +           2. Render the JobPostForm here.
// +           - We are NOT passing the `jobToEdit` prop, so it will run in "create" mode.
// +           - We pass our callback function to the `onSuccess` prop.
// +         */}
//           <JobPostForm onSuccess={handleJobCreated} />
//         </section>

//         <section className="bg-white p-4 md:p-6 rounded-lg shadow-md">
//           <h2 className="text-2xl font-bold mb-2">Company Profile</h2>
//           <p>You'll manage your company's public profile here.</p>
//           {/* CompanyProfileForm will go here */}
//         </section>
//       </div>
//     </div>
//   );
// };

// export default EmployerDashboardPage;

// client/src/pages/EmployerDashboardPage.js

import React, { useState, useEffect, useContext } from "react";
import AuthContext from "../context/AuthContext";
import JobPostForm from "../components/JobPostForm";
import MyJobList from "../components/MyJobList";
import api from "../utils/api";

const EmployerDashboardPage = () => {
  const { user } = useContext(AuthContext);
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [jobToEdit, setJobToEdit] = useState(null); // State for the job being edited

  useEffect(() => {
    const fetchJobs = async () => {
      try {
        const response = await api.get("/jobs/");
        console.log(user.id);
        // Example of filtering jobs on the frontend
        response.data.data = response.data.data.filter(
          (job) => job.employer === user.id //filtering jobs by employer ID
        ); // Assuming user._id is the employer's ID

        console.log("Fetched jobs:", response.data.data);
        setJobs(response.data.data);
      } catch (err) {
        console.error("Failed to fetch employer's jobs:", err);
        setError("Could not load your job postings. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    fetchJobs();
  }, [user.id]); // Adding user.id to the dependency array

  const handleJobCreated = (newJob) => {
    setJobs((prevJobs) => [newJob, ...prevJobs]); // Add the new job to the top of the list
  };

  const handleJobDelete = async (jobId) => {
    try {
      await api.delete(`/jobs/deleteJob/${jobId}`);
      setJobs((prevJobs) => prevJobs.filter((job) => job._id !== jobId));
      console.log("Job deleted successfully");
    } catch (error) {
      console.error("Failed to delete job:", error);
      setError("Could not delete the job. Please try again.");
    }
  };

  const handleEditClick = (job) => {
    setJobToEdit(job); // Set the job to be edited
    window.scrollTo({ top: 0, behaviour: 0 }); // Scroll to the top of the page
  };

  const handleJobUpdated = (updatedJob) => {
    setJobs(
      (prevJobs) =>
        prevJobs.map((job) => (job._id === updatedJob._id ? updatedJob : job)) // Update the job in the list
    );
    setJobToEdit(null); // Clear the job being edited after successful update
    console.log("Job updated successfully:", updatedJob);
  };

  return (
    <div className="container mx-auto p-4 mt-8">
      <header className="mb-8">{/* Header content */}</header>

      <div className="flex flex-col gap-8">
        {/* <section>
          <h2 className="text-2xl font-bold mb-4">Create a New Job Posting</h2>
          <JobPostForm onSuccess={handleJobCreated} />
        </section> */}

        <section>
          <h2 className="text-2xl font-bold mb-4">
            {jobToEdit ? "Edit Job Posting" : "Create a New Job Posting"}
          </h2>
          <JobPostForm
            onSuccess={jobToEdit ? handleJobUpdated : handleJobCreated}
            jobToEdit={jobToEdit} // Pass the job to edit (or null for create mode)
          />
          {jobToEdit && (
            <button
              className="mt-4 py-2 px-4 bg-gray-500 hover:bg-gray-600 text-white rounded-lg"
              onClick={() => setJobToEdit(null)}
            >
              Cancel Edit
            </button>
          )}
        </section>

        <section id="my-jobs-list">
          <h2 className="text-2xl font-bold mb-4">My Job Postings</h2>
          {loading ? (
            <p>Loading your jobs...</p>
          ) : error ? (
            <p className="text-red-600">{error}</p>
          ) : (
            <MyJobList
              jobs={jobs}
              onDelete={handleJobDelete}
              onEdit={handleEditClick}
            />
          )}
        </section>

        <section>{/* Company profile section */}</section>
      </div>
    </div>
  );
};

export default EmployerDashboardPage;
