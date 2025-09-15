import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { fetchJobById } from '../../services/api';
import './JobDetails.css';

const JobDetails = () => {
  const [job, setJob] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const { id } = useParams();
  const navigate = useNavigate();

  useEffect(() => {
    const getJobDetails = async () => {
      try {
        const jobData = await fetchJobById(id);
        setJob(jobData);
      } catch (err) {
        setError('Failed to load job details. Please try again later.');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    getJobDetails();
  }, [id]);

  if (loading) return (
    <div className="job-details-page">
      <div className="container">
        <div className="loading">
          <div className="spinner"></div>
          <p>Loading job details...</p>
        </div>
      </div>
    </div>
  );

  if (error) return (
    <div className="job-details-page">
      <div className="container">
        <div className="error">
          <h3>Oops! Something went wrong</h3>
          <p>{error}</p>
          <button onClick={() => navigate(-1)} className="back-btn">
            Go Back
          </button>
        </div>
      </div>
    </div>
  );

  if (!job) return (
    <div className="job-details-page">
      <div className="container">
        <div className="error">
          <h3>Job not found</h3>
          <p>The job you're looking for doesn't exist or may have been removed.</p>
          <button onClick={() => navigate('/')} className="back-btn">
            Browse All Jobs
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <div className="job-details-page">
      <div className="container">
        <button onClick={() => navigate(-1)} className="back-btn">
          &larr; Back to Jobs
        </button>
        
        <div className="job-details-card">
          <div className="job-header">
            <div>
              <h2>{job.title}</h2>
              <p className="company-name">{job.company}</p>
            </div>
            <div className="match-score-large">
              <span className="score-text">{job.score}/10</span>
              <span>Match Score</span>
            </div>
          </div>
          
          <div className="job-meta">
            <span className="location">{job.location}</span>
            <span className="type">{job.type}</span>
          </div>
          
          <div className="job-section">
            <h3>Job Description</h3>
            <p>{job.description}</p>
          </div>
          
          <div className="job-section">
            <h3>Why You're a Good Match</h3>
            <div className="reason-box">
              <p>{job.reason}</p>
            </div>
          </div>
          
          <div className="action-buttons">
            <button className="apply-btn">Apply Now</button>
            <button className="save-btn">Save for Later</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default JobDetails;