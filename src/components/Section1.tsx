import React from 'react';
import { Link, NavLink } from 'react-router-dom';

interface Section1Props {
  heading: string;
  content: string;
  images: string[];
  links: Array<{ text: string; href: string }>;
  id: string;
  businessType: string;
  targetAudience: string;
}

const Section1: React.FC<Section1Props> = ({
  heading,
  content,
  images,
  links,
  id,
  businessType,
  targetAudience,
}) => {
  return (
    <section id={id} className="hero py-12 bg-brand-4 text-brand-6">
      <div className="hero-content flex-col lg:flex-row-reverse">
        <div className="lg:w-1/2 lg:ml-12">
          <h1 className="text-4xl font-bold">{heading}</h1>
          <p className="py-6">{content}</p>
          <div className="flex space-x-4">
            {links?.map((link, index) => (
              <a
                key={index}
                href={link.href}
                className="btn btn-primary"
                target={link.href.startsWith('http') ? '_blank' : '_self'}
                rel={link.href.startsWith('http') ? 'noopener noreferrer' : undefined}
              >
                {link.text}
              </a>
            ))}
          </div>
        </div>
        <div className="lg:w-1/2 flex flex-wrap justify-center">
          {images.map((image, index) => (
            <img
              key={index}
              src={image}
              alt={`Image ${index}`}
              className="w-full max-w-sm mx-4 my-4 rounded-lg shadow-lg"
            />
          ))}
        </div>
      </div>
      <div className="hero-overlay bg-opacity-60"></div>
    </section>
  );
}

export default Section1;