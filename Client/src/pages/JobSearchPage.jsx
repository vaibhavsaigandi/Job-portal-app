// client/src/pages/JobSearchPage.js
import React,{useState,useEffect} from 'react';
import api from '../utils/api';
import JobCard from '../components/JobCard';
const JobSearchPage = () => {

  const [jobs,setJobs] = useState([]); //to store all the jobs in a array 
  const [searchParams, setSearchParams] = useState({
    search: '',     // Corresponds to the main search bar (title, keywords).
    location: '',   // Corresponds to the location filter.
    jobType: '',    // Corresponds to the job type filter.
  });
  
  const [pagination, setPagination] = useState({ 
    currentPage: 1,
    totalPages: 1,
    totalJobs: 0,
  }); //pagination purpose

  const [loading,setLoading] = useState(true); //for loading state  
  const [error,setError] = useState(null); // for error state

  // const fetchJobs = async () => {
  //   try {
  //     console.log("Fetching jobs with params:", searchParams, "page:", pagination.currentPage);
  //     setLoading(true);
  //     setError(null);
      
  //     // Use the browser's URLSearchParams API to easily construct the query string.
  //     // This handles encoding and filtering out empty values gracefully.
  //     const params = new URLSearchParams();
  //     params.append('page', pagination.currentPage);
  //     params.append('limit', 10); // Or make this configurable
  //     if (searchParams.search) params.append('search', searchParams.search);
  //     if (searchParams.location) params.append('location', searchParams.location);
  //     if (searchParams.jobType) params.append('jobType', searchParams.jobType);

  //     // Make the GET request using our pre-configured axios instance 'api'.
  //     // The final URL will look something like: /jobs?page=1&limit=10&search=Developer
  //     const response = await api.get(`/jobs?${params.toString()}`);

  //     // On success, update our state with the new data from the backend.
  //     setJobs(response.data.data);
  //     setPagination(response.data.pagination);
  //   } catch (error) { // FIXED: Changed 'err' to 'error'
  //     console.error("Failed to fetch jobs:", error);
  //     setError('Failed to load job listings. Please try again later.');
  //     setJobs([]);
  //   } finally {
  //     setLoading(false);
  //   }
  // };
// FIXED fetchJobs function with proper error handling and debugging
const fetchJobs = async () => {
  try {
    console.log("Fetching jobs with params:", searchParams, "page:", pagination.currentPage);
    setLoading(true);
    setError(null);
    
    // Build query parameters
    const params = new URLSearchParams();
    params.append('page', pagination.currentPage);
    params.append('limit', 10);
    if (searchParams.search) params.append('search', searchParams.search);
    if (searchParams.location) params.append('location', searchParams.location);
    if (searchParams.jobType) params.append('jobType', searchParams.jobType);

    const url = `/jobs?${params.toString()}`;
    console.log("Making request to:", url);

    // Make the API request
    const response = await api.get(url);
    
    console.log("API Response:", response.data);
    
    // Update state with response data
    setJobs(response.data.data || response.data.jobs || []);
    setPagination(response.data.pagination || {
      currentPage: 1,
      totalPages: 1,
      totalJobs: response.data.data?.length || 0
    });
    
  } catch (error) {
    console.error("Failed to fetch jobs:", error);
    console.error("Error details:", {
      message: error.message,
      status: error.response?.status,
      statusText: error.response?.statusText,
      data: error.response?.data
    });
    
    // Set user-friendly error message based on error type
    if (error.code === 'ERR_NETWORK') {
      setError('Unable to connect to server. Please check if the backend is running on port 3001.');
    } else if (error.response?.status === 404) {
      setError('API endpoint not found. Please check your backend routes.');
    } else if (error.response?.status >= 500) {
      setError('Server error. Please try again later.');
    } else {
      setError('Failed to load job listings. Please try again later.');
    }
    
    setJobs([]);
    setPagination({ currentPage: 1, totalPages: 1, totalJobs: 0 });
  } finally {
    setLoading(false);
  }
};
  useEffect(() => {
    console.log("running useEffect in jobsearch");
    fetchJobs();
  }, [searchParams, pagination.currentPage]); // Dependencies are correct

   
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setSearchParams(prevParams => ({
      ...prevParams,
      [name]: value,
    }));
  };

  const handleSearch = (e) => {
    e.preventDefault();
    // The useEffect already triggers on searchParams change
  };

  const handleClearFilters = () => {
    setSearchParams({
      search: '',
      location: '',
      jobType: '',
    });
  };
  const renderJobResults = () => {
    if (loading) {
      return <p className="text-center mt-4">Loading jobs...</p>;
    }
    if (error) {
      return <p className="text-red-500 text-center mt-4">{error}</p>;
    }
    if (jobs.length === 0) {
      return <p className="text-center mt-4">No jobs found matching your criteria. Try adjusting your filters.</p>;
    }
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mt-4">
        {jobs.map((job) => (
          <JobCard key={job._id} job={job} />
        ))}
      </div>
    );
  };

  return (
    <div className="container mx-auto p-4 mt-4">
      <div className="flex flex-col lg:flex-row gap-4">
        <aside className="lg:w-1/4">
          <h2 className="text-lg font-bold mb-4">Filters</h2>
          <div className="mb-4">
            <label htmlFor="jobType" className="block text-sm font-bold mb-2">Job Type</label>
            <select
              id="jobType"
              name="jobType"
              value={searchParams.jobType}
              onChange={handleInputChange}
              className="block w-full p-2 border border-gray-300 rounded-md"
            >
              <option value="">All Types</option>
              <option value="Full-time">Full-time</option>
              <option value="Part-time">Part-time</option>
              <option value="Contract">Contract</option>
              <option value="Internship">Internship</option>
            </select>
          </div>
          <div className="mb-4">
            <label htmlFor="location" className="block text-sm font-bold mb-2">Location</label>
            <input
              type="text"
              id="location"
              name="location"
              placeholder="e.g., Remote, New York"
              value={searchParams.location}
              onChange={handleInputChange}
              className="block w-full p-2 border border-gray-300 rounded-md"
            />
          </div>
          <button onClick={handleClearFilters} className="w-full bg-gray-100 hover:bg-gray-200 text-gray-800 py-2 px-4 rounded-md">
            Clear Filters
          </button>
        </aside>

        <main className="lg:w-3/4">
          <form className="flex gap-2 mb-4" onSubmit={handleSearch}>
            <input
              type="text"
              name="search"
              placeholder="Search by title, keywords, or company..."
              className="flex-grow p-2 border border-gray-300 rounded-md"
              value={searchParams.search}
              onChange={handleInputChange}
            />
            <button type="submit" className="bg-blue-500 hover:bg-blue-700 text-white py-2 px-4 rounded-md">
              Search
            </button>
          </form>

          <section>
            {renderJobResults()}
          </section>
        </main>
      </div>
    </div>
  );
};


export default JobSearchPage;