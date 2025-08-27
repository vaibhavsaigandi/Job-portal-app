// client/src/pages/ApplicantDashboardPage.jsx

import React, { useContext, useEffect, useState } from "react";
import AuthContext from "../context/AuthContext";
import api from "../utils/api";
import ProfileForm from "../components/ProfileForm";
import ResumeManager from "../components/ResumeManager";

const getStatusClass = (raw) => {
  const s = String(raw || "").toLowerCase();
  const map = {
    applied: "bg-blue-600",
    pending: "bg-yellow-500",
    reviewed: "bg-blue-500",
    interviewing: "bg-indigo-500",
    offered: "bg-green-600",
    rejected: "bg-red-500",
  };
  return map[s] || "bg-gray-500";
};

const ApplicantDashboardPage = () => {
  const { user } = useContext(AuthContext);

  const [profile, setProfile] = useState(null);
  const [loadingProfile, setLoadingProfile] = useState(true);
  const [error, setError] = useState(null);

  const [applications, setApplications] = useState([]); // keep array
  const [loadingApplications, setLoadingApplications] = useState(true);
  const [errorApplications, setErrorApplications] = useState(null);

  // Fetch profile
  useEffect(() => {
    if (!user?.id) return;
    const fetchDetails = async () => {
      try {
        setLoadingProfile(true);
        setError(null);
        const res = await api.get(`/user/${user.id}`);
        setProfile(res.data);
      } catch (err) {
        console.error("Failed to fetch profile", err);
        setError("Could not load your profile right now.");
      } finally {
        setLoadingProfile(false);
      }
    };
    fetchDetails();
  }, [user?.id]);

  // Fetch applications
  useEffect(() => {
    if (!user?.id) return;
    const fetchApplications = async () => {
      try {
        setLoadingApplications(true);
        setErrorApplications(null);

        const res = await api.get("/application/my-applications");
        // API shape: { success, count, data: [...] }
        const list = Array.isArray(res?.data?.data) ? res.data.data : [];
        setApplications(list);

        console.log("Fetched applications:", list);
      } catch (err) {
        console.error("Failed to fetch applications", err);
        setErrorApplications("Could not load your applications right now.");
      } finally {
        setLoadingApplications(false);
      }
    };
    fetchApplications();
  }, [user?.id]);

  if (!user) return <p>Loading user data...</p>;

  const displayName =
    profile?.fullName ||
    profile?.name ||
    user?.name ||
    user?.username ||
    "there";

  return (
    <div className="max-w-7xl mx-auto p-8 mt-8 mb-8">
      <header className="bg-gray-100 p-8 rounded-lg mb-10 text-center">
        <h1 className="text-3xl mb-2 text-gray-800">Welcome, {displayName}!</h1>
        <p className="text-gray-600 text-lg">
          This is your personal dashboard. Manage your profile and track your
          applications here.
        </p>
        {loadingProfile && (
          <p className="text-sm text-gray-500 mt-2">Loading profile…</p>
        )}
        {error && <p className="text-sm text-red-600 mt-2">{error}</p>}
      </header>

      <div className="grid grid-cols-1 gap-8">
        <section className="bg-white p-8 rounded-lg shadow-md">
          <h2 className="text-2xl mt-0 border-b-2 border-gray-200 pb-3 mb-4">
            My Profile
          </h2>
          {profile ? (
            <div className="text-gray-700">
              <p>
                <span className="font-medium">Name:</span>{" "}
                {profile.fullName || profile.name || "—"}
              </p>
              <p>
                <span className="font-medium">Email:</span>{" "}
                {profile.email || "—"}
              </p>
            </div>
          ) : (
            <p>Your profile information will be displayed and editable here.</p>
          )}
          <ProfileForm />
          <ResumeManager />
        </section>

        <section className="bg-white p-8 rounded-lg shadow-md">
          <h2 className="text-2xl mt-0 border-b-2 border-gray-200 pb-3 mb-4">
            My Applications
          </h2>

          {loadingApplications ? ( // check loading state
            <p>Loading your applications...</p>
          ) : errorApplications ? ( // check error state
            <p className="text-red-600 font-medium">{errorApplications}</p>
          ) : !Array.isArray(applications) || applications.length === 0 ? ( // check empty state
            <p>You haven't applied to any jobs yet. Start your search!</p>
          ) : (
            <div className="mt-6 flex flex-col gap-4">
              {applications.map((app, idx) => {
                const title = app?.job?.title ?? "Unknown role";
                const company =
                  app?.job?.company?.companyName ?? "Unknown company";
                const status = app?.status ?? "applied";
                const dateStr = (() => {
                  const d = app?.createdAt ? new Date(app.createdAt) : null;
                  return d && !isNaN(d)
                    ? d.toLocaleDateString(undefined, {
                        year: "numeric",
                        month: "short",
                        day: "numeric",
                      })
                    : "—";
                })();

                return (
                  <div
                    key={app?._id || idx}
                    className="flex justify-between items-center p-6 bg-gray-50 border border-gray-200 rounded-lg hover:shadow-md transition-shadow"
                  >
                    <div className="min-w-0">
                      <h3 className="text-lg font-medium text-gray-900 truncate">
                        {title}
                      </h3>
                      <p className="text-gray-600 truncate">{company}</p>
                    </div>

                    <div className="text-right shrink-0">
                      <span
                        className={`inline-block py-2 px-4 rounded-full text-sm font-semibold text-white ${getStatusClass(
                          status
                        )}`}
                        title={status}
                      >
                        {status}
                      </span>
                      <p className="text-sm text-gray-700 mt-2">
                        Applied on: {dateStr}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </section>
      </div>
    </div>
  );
};

export default ApplicantDashboardPage;
