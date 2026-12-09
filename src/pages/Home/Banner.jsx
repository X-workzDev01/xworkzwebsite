import React from "react";
import Marquee from "react-fast-marquee";

const Banner = () => {
  return (
    <div
      style={{
        marginTop: "10px",
        marginBottom: "10px",
        borderRadius: "5px",
        padding: "8px 0",
      }}
    >
      <Marquee
        pauseOnHover={true}
        play={true}
        speed={70}
        gradient={true}
        gradientWidth={100}
      >
        <span
          style={{
            color: "#f0094a",
            fontSize: "18px",
            fontWeight: "bold",
            fontFamily: "Lato, sans-serif",
            padding: "0 40px",
          }}
        >
          VTU-Approved Internship Programs for 2027 at X-WORKZ | X-WORKZ Authorized to Offer Internship Programs Under VTU | Python Full Stack Development | Enterprise Java Full Stack Development | React.js & Web Development | Generative AI with Java | Apply Now for 2027 Internship Programs Through the VTU Portal | Build Your Future with X-WORKZ
        </span>
      </Marquee>
    </div>
  );
};

export default Banner;
