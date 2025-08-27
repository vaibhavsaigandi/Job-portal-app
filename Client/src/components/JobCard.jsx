// client/src/components/JobCard.js

// import React from 'react';

// const JobCard = ({ job }) => {
//   const companyLogo = job.company?.logo || 'https://via.placeholder.com/80';

//   if (!job) {
//     return null;
//   }

//   return (
//     <div className="flex items-center gap-6 p-6 bg-white border border-gray-200 rounded-lg shadow-sm hover:shadow-md transition-shadow duration-200 ease-in-out mb-4 hover:-translate-y-0.5">
//       <div className="flex-shrink-0">
//         <img src={companyLogo} alt={`${job.company?.companyName} logo`} className="w-16 h-16 object-contain rounded-lg border border-gray-100" />
//       </div>

//       <div className="flex-grow">
//         <p className="text-sm text-gray-600 font-medium mb-1">{job.company?.companyName || 'Confidential'}</p>
//         <h3 className="text-lg font-semibold text-gray-800 mb-2">{job.title}</h3>
//         <p className="text-gray-600">{job.location}</p>
//       </div>

//       <div className="flex flex-col items-end gap-3">
//         <span className="px-3 py-1 bg-blue-50 text-blue-600 text-sm font-medium rounded-full">{job.jobType}</span>
//         {job.salaryRange && <span className="px-3 py-1 bg-green-50 text-green-600 text-sm font-medium rounded-full">{job.salaryRange}</span>}
//         <button className="px-4 py-2 bg-blue-600 text-white text-sm font-semibold rounded-lg hover:bg-blue-700 transition-colors duration-200">View Details</button>
//       </div>
//     </div>
//   );
// };

// export default JobCard; // code not working....

// import React from 'react';

// const JobCard = ({ job }) => {
//   const companyLogo = job.company?.logo || 'https://via.placeholder.com/80';

//   if (!job) {
//     return null;
//   }

//   // Format salary range properly
//   const formatSalaryRange = (salaryRange) => {
//     if (!salaryRange) return null;
    
//     // If it's already a string, return it
//     if (typeof salaryRange === 'string') return salaryRange;
    
//     // If it's an object with min/max, format it
//     if (typeof salaryRange === 'object' && (salaryRange.min || salaryRange.max)) {
//       const min = salaryRange.min ? `$${salaryRange.min.toLocaleString()}` : '';
//       const max = salaryRange.max ? `$${salaryRange.max.toLocaleString()}` : '';
      
//       if (min && max) {
//         return `${min} - ${max}`;
//       } else if (min) {
//         return `${min}+`;
//       } else if (max) {
//         return `Up to ${max}`;
//       }
//     }
    
//     return null;
//   };

//   const formattedSalary = formatSalaryRange(job.salaryRange);

//   return (
//     <div className="group relative flex items-center gap-6 p-6 bg-white border border-gray-200 rounded-xl shadow-sm hover:shadow-lg hover:border-blue-200 transition-all duration-300 ease-out mb-4 hover:-translate-y-1">
//       {/* Company Logo */}
//       <div className="flex-shrink-0">
//         <div className="w-16 h-16 rounded-xl border border-gray-100 bg-gray-50 overflow-hidden">
//           <img 
//             src={companyLogo} 
//             alt={`${job.company?.companyName} logo`} 
//             className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-300" 
//           />
//         </div>
//       </div>

//       {/* Job Details */}
//       <div className="flex-grow min-w-0">
//         <div className="mb-1">
//           <span className="inline-block text-sm text-gray-500 font-medium bg-gray-50 px-2 py-1 rounded-md">
//             {job.company?.companyName || 'Confidential'}
//           </span>
//         </div>
//         <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors duration-200 truncate">
//           {job.title}
//         </h3>
//         <div className="flex items-center text-gray-600">
//           <svg className="w-4 h-4 mr-1 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//             <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
//             <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
//           </svg>
//           <span className="text-sm font-medium">{job.location}</span>
//         </div>
//       </div>

//       {/* Job Badges and Action */}
//       <div className="flex flex-col items-end gap-3 flex-shrink-0">
//         <div className="flex flex-col items-end gap-2">
//           <span className="px-4 py-2 bg-gradient-to-r from-blue-50 to-blue-100 text-blue-700 text-sm font-semibold rounded-full border border-blue-200 shadow-sm">
//             {job.jobType}
//           </span>
//           {formattedSalary && (
//             <span className="px-4 py-2 bg-gradient-to-r from-green-50 to-green-100 text-green-700 text-sm font-semibold rounded-full border border-green-200 shadow-sm whitespace-nowrap">
//               {formattedSalary}
//             </span>
//           )}
//         </div>
//         <button className="px-6 py-2.5 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white text-sm font-semibold rounded-lg shadow-md hover:shadow-lg transform hover:scale-105 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2">
//           View Details
//         </button>
//       </div>
//     </div>
//   );
// };

// export default JobCard;

import React from 'react';
import {Link} from 'react-router-dom';

const JobCard = ({ job }) => {
  if (!job) return null;

  const companyLogo = job.company?.logo || 'https://via.placeholder.com/80';

  const formatSalaryRange = (salaryRange) => {
    if (!salaryRange) return null;
    if (typeof salaryRange === 'string') return salaryRange;

    if (typeof salaryRange === 'object') {
      const min = salaryRange.min ? `$${salaryRange.min.toLocaleString()}` : '';
      const max = salaryRange.max ? `$${salaryRange.max.toLocaleString()}` : '';
      if (min && max) return `${min} - ${max}`;
      if (min) return `${min}+`;
      if (max) return `Up to ${max}`;
    }

    return null;
  };

  const formattedSalary = formatSalaryRange(job.salaryRange);

  return (
    <div className="bg-white border border-gray-200 rounded-2xl shadow-sm hover:shadow-md transition-all p-6 w-full max-w-sm mx-auto flex flex-col justify-between gap-4">
      {/* Top: Logo + Info */}
      <div className="flex flex-col items-center text-center gap-4">
        {/* Logo */}
        <div className="w-16 h-16 rounded-lg bg-gray-50 border border-gray-100 flex items-center justify-center overflow-hidden">
          <img
            src={companyLogo}
            alt={`${job.company?.companyName} logo`}
            className="w-full h-full object-contain"
          />
        </div>

        {/* Text Info */}
        <div>
          <h3 className="text-lg font-semibold text-gray-900">{job.title}</h3>
          <p className="text-sm text-gray-500">{job.company?.companyName || 'Confidential'}</p>
        </div>

        {/* Location */}
        <div className="flex items-center text-sm text-gray-600">
          <svg className="w-4 h-4 mr-1 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
          </svg>
          {job.location}
        </div>
      </div>

      {/* Middle: Badges */}
      <div className="flex justify-center flex-wrap gap-2">
        {job.jobType && (
          <span className="bg-blue-100 text-blue-800 text-xs font-medium px-3 py-1 rounded-full border border-blue-200">
            {job.jobType}
          </span>
        )}
        {formattedSalary && (
          <span className="bg-green-100 text-green-800 text-xs font-medium px-3 py-1 rounded-full border border-green-200">
            {formattedSalary}
          </span>
        )}
      </div>

      {/* Bottom: CTA */}
      <div className="flex justify-center">
        <Link to={`/jobs/${job._id}`}>
        <button className="w-full md:w-auto px-5 py-2 text-sm bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-md shadow transition focus:outline-none focus:ring-2 focus:ring-blue-500">
          View Details
        </button>
        </Link>
      </div>
    </div>
  );
};

export default JobCard;


