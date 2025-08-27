// // client/src/components/Footer.js

// import React from "react";

// const Footer = () => {
//   return (
//     <footer className="footer">
//       <div className="footer-container">
//         <p>&copy; {new Date().getFullYear()} JobBoard. All Rights Reserved.</p>
//         <p>A Portfolio Project</p>
//       </div>
//     </footer>
//   );
// };

// export default Footer;
// Footer.js
import React from "react";

const Footer = () => {
  return (
    <footer className="bg-gray-800 text-white p-4 text-center">
      <div className="container mx-auto">
        <p>&copy; {new Date().getFullYear()} JobBoard. All Rights Reserved.</p>
        <p>A Portfolio Project</p>
      </div>
    </footer>
  );
};

export default Footer;
