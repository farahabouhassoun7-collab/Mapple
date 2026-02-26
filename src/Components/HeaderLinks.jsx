import { NavLink } from "react-router-dom";

const HeaderLinks = ({ mobile = false, onLinkClick }) => {
    const Links = [
      { to: "/", lable: "Home" },
      { to: "/about", lable: "About" },
      { to: "/pricing", lable: "Pricing" },
      { to: "/products", lable: "Products" },
      { to: "/resources", lable: "Resources" },
    ];

  return (
    <nav className={mobile ? "flex flex-col items-center gap-6 text-white" : "hidden md:flex items-center gap-8 text-white py-3"}>
        {Links.map((link) => (
            <NavLink 
              key={link.to} 
              to={link.to} 
              onClick={onLinkClick}
              className={mobile ? "text-2xl font-medium hover:text-gray-300 transition-colors" : "hover:opacity-70"}
            >
               {link.lable}
            </NavLink>
        ))}
    </nav>
  )
}

export default HeaderLinks