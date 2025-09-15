import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import JobCard from '../../components/JobCard/JobCard';
import { fetchJobs } from '../../services/api';
import './Home.css';

const Home = () => {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const getJobs = async () => {
      try {
        const jobData = await fetchJobs();
        setJobs(jobData);
      } catch (err) {
        setError('Failed to load jobs. Please try again later.');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    getJobs();
  }, []);

  const handleJobClick = (jobId) => {
    navigate(`/job/${jobId}`);
  };

  if (loading) return (
    <div className="home-page">
      <div className="container">
        <div className="loading">
          <div className="spinner"></div>
          <p>Loading AI-powered recommendations...</p>
        </div>
      </div>
    </div>
  );

  if (error) return (
    <div className="home-page">
      <div className="container">
        <div className="error">
          <h3>Oops! Something went wrong</h3>
          <p>{error}</p>
          <button onClick={() => window.location.reload()} className="retry-btn">
            Try Again
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <div className="home-page">
      <div className="container">
        <div className="page-header">
          <h2>Your AI-Recommended PM Internships</h2>
          <p className="subtitle">We've analyzed your profile and found {jobs.length} perfect matches</p>
        </div>
        
        <div className="jobs-list">
          {jobs.map(job => (
            <JobCard key={job.id} job={job} onClick={handleJobClick} />
          ))}
        </div>
        
        {jobs.length === 0 && !loading && (
          <div className="no-jobs">
            <h3>No internships found</h3>
            <p>We couldn't find any internships matching your profile at the moment. Please check back later or try updating your preferences.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Home;