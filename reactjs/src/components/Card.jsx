import React from "react";
import { Bookmark } from 'lucide-react'


const Card = ({ job }) => {
  return (
    <div className="card">
      <div className="top">
        <img src={job.logo} alt={`${job.company} logo`} />
        <button type="button">
          Save <Bookmark size={14} color="currentColor" />
        </button>
      </div>

      <div className="center">
        <h3>
          {job.company} <span>{job.postedAt}</span>
        </h3>
        <h2>{job.role}</h2>
        <div>
          {job.tags.map((tag) => (
            <h4 key={tag}>{tag}</h4>
          ))}
        </div>
      </div>

      <div className="bottom">
        <div>
          <h3>{job.salary}</h3>
          <p>{job.location}</p>
        </div>
        <button type="button">Apply Now</button>
      </div>
    </div>
  );
};

export default Card;