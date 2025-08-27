// // client/src/utils/api.js

// import axios from 'axios';

// // 1. CREATE A CUSTOM AXIOS INSTANCE
// // We use axios.create() to create a new instance of axios with a custom configuration.
// // This is better than modifying the global axios instance.
// const api = axios.create({
//   // 2. SET A BASE URL
//   // All requests made with this instance will be prefixed with this URL.
//   // This means instead of `axios.get('http://localhost:5000/api/jobs')`,
//   // we can just write `api.get('/jobs')`.
//   // It's a good practice to pull this from an environment variable.
//   baseURL: process.env.REACT_APP_API_URL || 'http://localhost:3001/api',
//   headers: {
//     'Content-Type': 'application/json',
//   },
// });

// // 3. CREATE A REQUEST INTERCEPTOR
// // api.interceptors.request.use() allows us to run code before a request is sent.
// // This is the perfect place to dynamically add the Authorization header.
// api.interceptors.request.use(
//   (config) => {
//     // A. Get the token from localStorage on each request.
//     const token = localStorage.getItem('token');

//     // B. If the token exists, add it to the request's Authorization header.
//     if (token) {
//       // The 'config' object contains all the request details, including headers.
//       // We are adding the 'Bearer' token, which is the standard for JWTs.
//       config.headers.Authorization = `Bearer ${token}`;
//     }

//     // C. It is CRUCIAL to return the config object, otherwise the request will be blocked.
//     return config;
//   },
//   (error) => {
//     // This function is triggered if something goes wrong with setting up the request.
//     // We return a Promise.reject to pass the error along to the part of our
//     // code that made the initial request (e.g., a .catch() block).
//     return Promise.reject(error);
//   }
// );

// // 4. EXPORT THE CUSTOM INSTANCE
// // We export our pre-configured instance as the default export from this module.
// // Now, anywhere in our app, we can `import api from './utils/api'` and use it.
// export default api;
// client/src/utils/api.js

import axios from 'axios';

// VITE ENVIRONMENT VARIABLES
// In Vite, environment variables are accessed via import.meta.env
// They must be prefixed with VITE_ to be exposed to the client

// 1. CREATE A CUSTOM AXIOS INSTANCE
// We use axios.create() to create a new instance of axios with a custom configuration.
// This is better than modifying the global axios instance.
const api = axios.create({
  // 2. SET A BASE URL
  // All requests made with this instance will be prefixed with this URL.
  // This means instead of `axios.get('http://localhost:5000/api/jobs')`,
  // we can just write `api.get('/jobs')`.
  // It's a good practice to pull this from an environment variable.
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:3001/api',
  headers: {
    'Content-Type': 'application/json',
  },
});

// 3. CREATE A REQUEST INTERCEPTOR
// api.interceptors.request.use() allows us to run code before a request is sent.
// This is the perfect place to dynamically add the Authorization header.
api.interceptors.request.use(
  (config) => {
    // A. Get the token from localStorage on each request.
    const token = localStorage.getItem('token');

    // B. If the token exists, add it to the request's Authorization header.
    if (token) {
      // The 'config' object contains all the request details, including headers.
      // We are adding the 'Bearer' token, which is the standard for JWTs.
      // config.headers.Authorization = `Bearer ${token}`;
      config.headers.Authorization = `${token}`;
    }

    // C. It is CRUCIAL to return the config object, otherwise the request will be blocked.
    return config;
  },
  (error) => {
    // This function is triggered if something goes wrong with setting up the request.
    // We return a Promise.reject to pass the error along to the part of our
    // code that made the initial request (e.g., a .catch() block).
    return Promise.reject(error);
  }
);

// 4. EXPORT THE CUSTOM INSTANCE
// We export our pre-configured instance as the default export from this module.
// Now, anywhere in our app, we can `import api from './utils/api'` and use it.
export default api;