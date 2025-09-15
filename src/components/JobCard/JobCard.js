import React from 'react';
import './JobCard.css';

const JobCard = ({ job, onClick }) => {
  return (
    <div className="job-card" onClick={() => onClick(job.id)}>
      <div className="job-header">
        <h3>{job.title}</h3>
        <div className="match-score">
          <span className="score-badge">{job.score}/10 Match</span>
        </div>
      </div>
      <p><strong>Company:</strong> {job.company}</p>
      <p><strong>Location:</strong> {job.location}</p>
      <p><strong>Type:</strong> {job.type}</p>
      <p className="job-description">{job.description?.substring(0, 100)}...</p>
      <div className="reason-preview">
        <strong>Why you're a good match:</strong> {job.reason?.substring(0, 80)}...
      </div>
      <button className="view-details-btn">View Details & Apply</button>
    </div>
  );
};

export default JobCard;