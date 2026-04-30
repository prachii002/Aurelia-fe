// import { Link } from "react-router-dom";

// const CollectionDropdown = ({ closeMenu }) => {
//   const linkStyle = "hover:text-[#D4AF37] cursor-pointer transition-colors";

//   return (
//     <div className="w-full bg-white/80 backdrop-blur-xl border-t border-white/20 shadow-2xl py-16 animate-fadeIn">
//       <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 px-10 text-left">
//         <div className="flex flex-col space-y-3 pt-8 md:pt-0 text-black">
//           <h3 className="font-serif text-lg text-black/80 tracking-wide pb-1 border-b border-black/10">
//             Collection
//           </h3>
//           <ul className="space-y-3 text-sm text-gray-700 font-light">
//             {/* Wrap these in Links and call closeMenu on click */}

//             <li className={linkStyle}>
//               <Link to="/collection/rings" onClick={closeMenu}>
//                 Rings
//               </Link>
//             </li>
//             <li className={linkStyle}>
//               <Link to="/collection/statementpieces" onClick={closeMenu}>
//                 Statement Pieces
//               </Link>
//             </li>
//             <li className={linkStyle}>
//               <Link to="/collection/Earings" onClick={closeMenu}>
//                 Earrings
//               </Link>
//             </li>
//             <li className={linkStyle}>
//               <Link to="/collection/neckpieces" onClick={closeMenu}>
//                 Neckpieces
//               </Link>
//             </li>
//           </ul>
//         </div>

//         <div className="flex flex-col space-y-3 ">
//           <h3 className="font-serif text-lg text-black/80 tracking-wide pb-1 border-b border-black/10">
//             Style
//           </h3>
//           <ul className="space-y-3 text-sm text-gray-700 font-light">
//             <li className={linkStyle}>
//               <Link to="/collection/Minimal" onClick={closeMenu}>
//                 Minimal Elegance
//               </Link>
//             </li>
//             <li className={linkStyle}>
//               <Link to="/collection/bridal" onClick={closeMenu}>
//                 Bridal Collection
//               </Link>
//             </li>
//             <li className={linkStyle}>
//               <Link to="/collection/sunday" onClick={closeMenu}>
//                 Sunday Brunch
//               </Link>
//             </li>
//             <li className={linkStyle}>
//               <Link to="/collection/Heirlooms" onClick={closeMenu}>
//                 Heirlooms
//               </Link>
//             </li>
//           </ul>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default CollectionDropdown;
