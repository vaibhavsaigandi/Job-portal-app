import React, { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import api from "../utils/api";

const ApplicantsListPage = () => {
  // Must match your Route param name exactly (e.g., /:jobId)
  const { jobId } = useParams();

  const [job, setJob] = useState(null);
  const [applicants, setApplicants] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!jobId) return; // guard against undefined id

    const fetchApplicants = async () => {
      try {
        setLoading(true);

        // 1) Fetch applications for this job (this returns an ARRAY)
        // Make sure your backend is mounted at /api/applications
        const res = await api.get(`/application/job/${jobId}`);
        const apps = Array.isArray(res.data?.data) ? res.data.data : [];
        setApplicants(apps);

        // 2) Fetch the job to get the title
        const jobRes = await api.get(`/jobs/${jobId}`);
        setJob(jobRes.data?.data ?? null);

        // Optional debug
        console.log("Fetched job:", jobRes.data?.data);
        console.log("Fetched applicants:", apps);
      } catch (err) {
        console.error("Failed to fetch applicants:", err);
        setError(
          err.response?.data?.message ||
            "Could not load applicant data. Please try again."
        );
        setApplicants([]); // keep it an array to avoid render errors
      } finally {
        setLoading(false);
      }
    };

    fetchApplicants();
  }, [jobId]);

  const handleStatusChange = async (applicationId, newStatus) => {
    try {
      console.log(
        `Trying to update application ${applicationId} to status: ${newStatus}`
      );
      const res = await api.put(`/application/job/${applicationId}`, {
        status: newStatus,
      }); // send the new status to the backend
      if (!res.data.success) {
        throw new Error(res.data.message || "Failed to update status");
      }
      setApplicants((prev) =>
        prev.map(
          (
            app // Update the status of the specific application
          ) => (app._id === applicationId ? { ...app, status: newStatus } : app)
        )
      );
      console.log(
        `Updated application ${applicationId} to status: ${newStatus}`
      );
    } catch (error) {
      console.error("Failed to update status:", error);
      setError(
        error.response?.data?.message ||
          "Could not update application status. Please try again."
      );
      alert;
      ("Failed to update status. Please try again later.");
    }
  };

  if (loading) {
    return (
      <div className="max-w-[1200px] mx-auto my-8 p-8">
        <p>Loading applicants...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="max-w-[1200px] mx-auto my-8 p-8">
        <p className="text-red-600 font-medium">{error}</p>
      </div>
    );
  }

  return (
    <div className="max-w-[1200px] mx-auto my-8 p-8">
      <header className="mb-8 border-b-2 border-gray-100 pb-6">
        <Link
          to="/employer-dashboard"
          className="text-[#1e90ff] font-semibold no-underline text-base hover:underline"
        >
          &larr; Back to Dashboard
        </Link>
        <h1 className="mt-4 m-0 text-2xl text-[#333] font-bold">
          Applicants for "{job?.title || "Unknown Job"}"
        </h1>
      </header>

      {(applicants?.length ?? 0) === 0 ? (
        <p className="text-center mt-12 p-8 bg-[#f9f9f9] rounded-lg text-[#555] font-medium">
          No one has applied to this job yet.
        </p>
      ) : (
        <div className="overflow-x-auto bg-white rounded-lg shadow-[0_4px_15px_rgba(0,0,0,0.08)]">
          <table className="w-full border-collapse">
            <thead>
              <tr>
                <th className="px-5 py-4 text-left border-b border-[#e9e9e9] bg-[#f7f9fc] text-[0.9rem] font-semibold text-[#555] uppercase tracking-wide">
                  Applicant Name
                </th>
                <th className="px-5 py-4 text-left border-b border-[#e9e9e9] bg-[#f7f9fc] text-[0.9rem] font-semibold text-[#555] uppercase tracking-wide">
                  Applied On
                </th>
                <th className="px-5 py-4 text-left border-b border-[#e9e9e9] bg-[#f7f9fc] text-[0.9rem] font-semibold text-[#555] uppercase tracking-wide">
                  Status
                </th>
                <th className="px-5 py-4 text-left border-b border-[#e9e9e9] bg-[#f7f9fc] text-[0.9rem] font-semibold text-[#555] uppercase tracking-wide">
                  Resume
                </th>
                <th className="px-5 py-4 text-left border-b border-[#e9e9e9] bg-[#f7f9fc] text-[0.9rem] font-semibold text-[#555] uppercase tracking-wide">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody>
              {(applicants ?? []).map(
                (
                  application // applicants is an array of applications with nulish checks
                ) => (
                  <tr key={application._id} className="hover:bg-[#fdfdfd]">
                    <td className="px-5 py-4 text-left border-b border-[#e9e9e9]">
                      {/* applicant, not user */}
                      {application.applicant?.name || "N/A"}
                    </td>
                    <td className="px-5 py-4 text-left border-b border-[#e9e9e9]">
                      {new Date(application.createdAt).toLocaleDateString()}
                    </td>
                    <td className="px-5 py-4 text-left border-b border-[#e9e9e9]">
                      <span
                        className={`inline-block px-3 py-1 rounded-[16px] text-[0.85rem] font-semibold text-white capitalize min-w-[80px] text-center ${
                          application.status?.toLowerCase() === "applied"
                            ? "bg-[#1e90ff]"
                            : application.status?.toLowerCase() === "viewed"
                            ? "bg-[#ff8f00]"
                            : application.status?.toLowerCase() === "rejected"
                            ? "bg-[#c62828]"
                            : application.status?.toLowerCase() ===
                              "shortlisted"
                            ? "bg-[#2e7d32]"
                            : "bg-gray-400"
                        }`}
                      >
                        {application.status}
                      </span>
                    </td>
                    <td className="px-5 py-4 text-left border-b border-[#e9e9e9]">
                      {application.resumeURL ? (
                        <a
                          href={application.resumeURL}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-[#2e7d32] font-semibold no-underline hover:underline"
                        >
                          View Resume
                        </a>
                      ) : (
                        "No Resume"
                      )}
                    </td>
                    <td className="px-5 py-4 text-left border-b border-[#e9e9e9]">
                      {/* <button
                        className="px-4 py-2 border border-[#ddd] rounded font-semibold cursor-not-allowed bg-[#f1f1f1] text-[#333] transition-colors duration-200 hover:bg-[#e0e0e0] disabled:opacity-60"
                        disabled
                      >
                        Update Status
                      </button> */}
                      <select
                        className="px-4 py-2 border border-[#ddd] rounded font-semibold cursor-pointer bg-white text-[#333] transition-colors duration-200 hover:bg-[#f1f1f1]"
                        value={application.status}
                        onChange={(e) =>
                          handleStatusChange(application._id, e.target.value)
                        }
                      >
                        <option value="Apllied">Apllied</option>
                        <option value="Viewed">Viewed</option>
                        <option value="Shortlisted">Shortlisted</option>
                        <option value="Rejected">Rejected</option>
                      </select>
                    </td>
                  </tr>
                )
              )}
              {/* Ensures table is responsive on small screens */}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default ApplicantsListPage;
