import React from "react";

// API
import footerData from "../../api/footerApi.json";

// Icons
import { MdPlace } from "react-icons/md";
import { IoCallSharp } from "react-icons/io5";
import { TbMailPlus } from "react-icons/tb";

const Footer = () => {
  const footerIcon = {
    MdPlace: <MdPlace />,
    IoCallSharp: <IoCallSharp />,
    TbMailPlus: <TbMailPlus />,
  };

  return (
    <footer className="footer-section">
      <div className="container grid grid-three-cols">
        {footerData.map((data, index) => (
          <div key={index} className="footer-contact">
            <div className="icon">{footerIcon[data.icon]}</div>
            <div className="footer-contact-text">
              <p>{data.title}</p>
              <p>{data.details}</p>
            </div>
          </div>
        ))}
      </div>
    </footer>
  );
};

export default Footer;
