// // client/src/components/ResumeManager.js
// import React, { useState, useContext } from "react";
// import AuthContext from "../context/AuthContext";
// import axios from "axios";
// import api from "../utils/api";

// const ResumeManager = () => {
//   const { user, updateUser } = useContext(AuthContext);
//   const [selectedFile, setSelectedFile] = useState(null);
//   const [isUploading, setIsUploading] = useState(false);
//   const [uploadProgress, setUploadProgress] = useState("");
//   const [uploadError, setUploadError] = useState("");

//   const handleFileChange = async (e) => {
//     const file = e.target.files[0];
//     if (!file) return;

//     setSelectedFile(file);
//     setUploadError("");
//     setIsUploading(true);
//     setUploadProgress("Preparing to upload...");

//     try {
//       // 1. Get upload signature from backend
//       setUploadProgress("Requesting upload permission...");
//       const signatureResponse = await api.get("/upload/signature");
//       const signatureData = signatureResponse.data.data;

//       // 2. Upload directly to Cloudinary
//       setUploadProgress("Uploading resume...");
//       const cloudinaryResponse = await uploadToCloudinary(file, signatureData);

//       // 3. Resume URL
//       const resumeUrl = cloudinaryResponse.data.secure_url;
//       console.log("File uploaded! URL:", resumeUrl);
//       setUploadProgress("Upload complete! Saving...");

//       // // Future: Save to DB with api.put('/users/profile', { resumeUrl })

//       // await new Promise((resolve) => setTimeout(resolve, 1000));

//       // setUploadProgress("Your resume has been updated!");
//       // setTimeout(() => {
//       //   setUploadProgress("");
//       //   setSelectedFile(null);
//       // }, 5000);

//       const serverResponse = await api.put("/user/profileUpdate", {
//         resumeURL: resumeUrl,
//       });
//       console.log("Server response:", serverResponse.data);
//       if (serverResponse.data.user && serverResponse.data.token) {
//         setUploadProgress("Your resume has been updated!");
//         localStorage.setItem("token", serverResponse.data.token);
//         updateUser(serverResponse.data.user); // Update user context with new data
//         setTimeout(() => {
//           setUploadProgress("");
//           setSelectedFile(null);
//         }, 5000);
//       }
//     } catch (err) {
//       console.error("Upload error:", err);
//       setUploadError("The upload failed. Please try again.");
//     } finally {
//       setIsUploading(false);
//     }
//   };

//   const uploadToCloudinary = (file, signatureData) => {
//     const url = `https://api.cloudinary.com/v1_1/${signatureData.cloudName}/auto/upload`;

//     const formData = new FormData();
//     formData.append("file", file);
//     formData.append("api_key", signatureData.apiKey);
//     formData.append("timestamp", signatureData.timestamp);
//     formData.append("folder", signatureData.folder);
//     formData.append("signature", signatureData.signature);

//     return axios.post(url, formData, {
//       headers: { "Content-Type": "multipart/form-data" },
//       onUploadProgress: (progressEvent) => {
//         const percentCompleted = Math.round(
//           (progressEvent.loaded * 100) / progressEvent.total
//         );
//         console.log(`Upload Progress: ${percentCompleted}%`);
//       },
//     });
//   };

//   return (
//     <div className="mt-8 border-t border-gray-200 pt-8">
//       <h4 className="text-lg font-semibold mb-4 text-gray-800">My Resume</h4>

//       {user?.resumeURL ? (
//         <div className="bg-green-50 border border-green-300 p-4 rounded-lg mb-4 flex justify-between items-center">
//           <p className="text-sm text-gray-700">A resume is on file.</p>
//           <a
//             href={user.resumeURL}
//             target="_blank"
//             rel="noopener noreferrer"
//             className="text-green-600 hover:text-green-800 font-medium text-sm"
//           >
//             View Current Resume
//           </a>
//         </div>
//       ) : (
//         <p className="mb-4 text-gray-500 text-sm">
//           You have not uploaded a resume yet.
//         </p>
//       )}

//       <div className="flex items-center gap-3 mb-4">
//         <label
//           htmlFor="resume-upload"
//           className={`px-4 py-2 rounded-md border text-sm font-medium cursor-pointer transition ${
//             isUploading
//               ? "bg-gray-200 text-gray-500 border-gray-300 cursor-not-allowed"
//               : "bg-gray-100 hover:bg-gray-200 border-gray-300 text-gray-700"
//           }`}
//         >
//           {isUploading ? "Processing..." : "Choose New Resume"}
//         </label>
//         <input
//           id="resume-upload"
//           type="file"
//           accept=".pdf,.doc,.docx"
//           onChange={handleFileChange}
//           className="hidden"
//           disabled={isUploading}
//         />
//         {selectedFile && !uploadProgress && !uploadError && (
//           <span className="text-gray-700 text-sm bg-gray-100 px-3 py-1 rounded-md">
//             {selectedFile.name}
//           </span>
//         )}
//       </div>

//       {isUploading && (
//         <p className="text-sm text-blue-600 font-medium">{uploadProgress}</p>
//       )}
//       {uploadError && (
//         <p className="text-sm text-red-600 font-medium">{uploadError}</p>
//       )}
//     </div>
//   );
// };

// export default ResumeManager;

// client/src/components/ResumeManager.js
import React, { useState, useContext, useEffect } from "react";
import AuthContext from "../context/AuthContext";
import axios from "axios";
import api from "../utils/api";

const ResumeManager = () => {
  const { user, updateTokenAndUser } = useContext(AuthContext); // use the correct function
  const [selectedFile, setSelectedFile] = useState(null);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState("");
  const [uploadError, setUploadError] = useState("");

  const handleFileChange = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setSelectedFile(file);
    setUploadError("");
    setIsUploading(true);
    setUploadProgress("Preparing to upload...");

    try {
      // 1. Get upload signature from backend
      setUploadProgress("Requesting upload permission...");
      const signatureResponse = await api.get("/upload/signature");
      const signatureData = signatureResponse.data.data;

      // 2. Upload directly to Cloudinary
      setUploadProgress("Uploading resume...");
      const cloudinaryResponse = await uploadToCloudinary(file, signatureData);

      // 3. Resume URL
      const resumeUrl = cloudinaryResponse.data.secure_url;
      console.log("File uploaded! URL:", resumeUrl);
      setUploadProgress("Upload complete! Saving...");

      // 4. Update user profile on server
      const serverResponse = await api.put("/user/profileUpdate", {
        resumeUrl, // note: backend expects 'resumeUrl'
      });
      console.log("Server response:", serverResponse.data);

      if (serverResponse.data.user && serverResponse.data.token) {
        setUploadProgress("Your resume has been updated!");

        // Save new token and update context
        localStorage.setItem("token", serverResponse.data.token);
        updateTokenAndUser(serverResponse.data.token, serverResponse.data.user);
        console.log("Updated user:", serverResponse.data.user);
        setTimeout(() => {
          setUploadProgress("");
          setSelectedFile(null);
        }, 5000);
      }
    } catch (err) {
      console.error("Upload error:", err);
      setUploadError("The upload failed. Please try again.");
    } finally {
      setIsUploading(false);
    }
  };

  const uploadToCloudinary = (file, signatureData) => {
    const url = `https://api.cloudinary.com/v1_1/${signatureData.cloudName}/auto/upload`;

    const formData = new FormData();
    formData.append("file", file);
    formData.append("api_key", signatureData.apiKey);
    formData.append("timestamp", signatureData.timestamp);
    formData.append("folder", signatureData.folder);
    formData.append("signature", signatureData.signature);

    return axios.post(url, formData, {
      headers: { "Content-Type": "multipart/form-data" },
      onUploadProgress: (progressEvent) => {
        const percentCompleted = Math.round(
          (progressEvent.loaded * 100) / progressEvent.total
        );
        console.log(`Upload Progress: ${percentCompleted}%`);
      },
    });
  };
  useEffect(() => {
    console.log("User in context updated:", user);
  }, [user]);
  return (
    <div className="mt-8 border-t border-gray-200 pt-8">
      <h4 className="text-lg font-semibold mb-4 text-gray-800">My Resume</h4>

      {user?.resumeUrl ? (
        <div className="bg-green-50 border border-green-300 p-4 rounded-lg mb-4 flex justify-between items-center">
          <p className="text-sm text-gray-700">A resume is on file.</p>
          <a
            href={user.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-green-600 hover:text-green-800 font-medium text-sm"
          >
            View Current Resume
          </a>
        </div>
      ) : (
        <p className="mb-4 text-gray-500 text-sm">
          You have not uploaded a resume yet.
        </p>
      )}

      <div className="flex items-center gap-3 mb-4">
        <label
          htmlFor="resume-upload"
          className={`px-4 py-2 rounded-md border text-sm font-medium cursor-pointer transition ${
            isUploading
              ? "bg-gray-200 text-gray-500 border-gray-300 cursor-not-allowed"
              : "bg-gray-100 hover:bg-gray-200 border-gray-300 text-gray-700"
          }`}
        >
          {isUploading ? "Processing..." : "Choose New Resume"}
        </label>
        <input
          id="resume-upload"
          type="file"
          accept=".pdf,.doc,.docx"
          onChange={handleFileChange}
          className="hidden"
          disabled={isUploading}
        />
        {selectedFile && !uploadProgress && !uploadError && (
          <span className="text-gray-700 text-sm bg-gray-100 px-3 py-1 rounded-md">
            {selectedFile.name}
          </span>
        )}
      </div>

      {isUploading && (
        <p className="text-sm text-blue-600 font-medium">{uploadProgress}</p>
      )}
      {uploadError && (
        <p className="text-sm text-red-600 font-medium">{uploadError}</p>
      )}
    </div>
  );
};

export default ResumeManager;
