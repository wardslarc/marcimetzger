import React, { useEffect } from 'react';
import './LogoShowcase.css'; // Import the CSS file

const LogoShowcase = () => {
  const logos = [
    { id: 1, url: "https://img1.wsimg.com/isteam/ip/067a4d42-19e8-46d9-9bed-578bf62dd44e/BIG%20CIRCLE%202.png/:/rs=w:100,h:100,cg:true,m/cr=w:100,h:100", alt: "BIG CIRCLE" },
    { id: 2, url: "https://img1.wsimg.com/isteam/ip/067a4d42-19e8-46d9-9bed-578bf62dd44e/Equal%20Housing%20Logo.png/:/cr=t:0%25,l:0%25,w:100%25,h:100%25/rs=w:100,h:100,cg:true", alt: "Equal Housing Lender" },
    { id: 3, url: "https://img1.wsimg.com/isteam/ip/067a4d42-19e8-46d9-9bed-578bf62dd44e/Realtor%20Pin.jpg/:/cr=t:0%25,l:0%25,w:100%25,h:100%25/rs=w:112,h:100,cg:true", alt: "Realtor Association" },
    { id: 4, url: "https://img1.wsimg.com/isteam/ip/067a4d42-19e8-46d9-9bed-578bf62dd44e/Chamber.jpg/:/rs=w:100,h:100,cg:true,m/cr=w:100,h:100", alt: "Chamber of Commerce" }
  ];

  useEffect(() => {
    const items = document.querySelectorAll('.logo-item');

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('show');
          } else {
            entry.target.classList.remove('show');
          }
        });
      },
      { threshold: 0.2 }
    );

    items.forEach(item => observer.observe(item));

    return () => observer.disconnect();
  }, []);

  return (
    <div className="logo-showcase">
      <div className="logo-container">
        {logos.map((logo) => (
          <div key={logo.id} className="logo-item">
            <img src={logo.url} alt={logo.alt} loading="lazy" />
          </div>
        ))}
      </div>
    </div>
  );
};

export default LogoShowcase;
