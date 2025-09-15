// For now, we'll use dummy data instead of real API calls
import dummyJobs from '../data/dummyJobs.json';

// Simulate API delay
const simulateDelay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

export const fetchJobs = async () => {
  try {
    // Simulate network delay
    await simulateDelay(1000);
    
    // Transform the dummy data to match frontend expectations
    const transformedJobs = dummyJobs.recommendations.map(job => ({
      id: job.job_id,
      title: job.job_title,
      description: job.job_description,
      score: job.score,
      reason: job.reason,
      company: job.company,
      location: job.location,
      type: job.type
    }));
    
    return transformedJobs;
  } catch (error) {
    console.error("Error loading jobs:", error);
    throw error;
  }
};

export const fetchJobById = async (id) => {
  try {
    // Simulate network delay
    await simulateDelay(800);
    
    // Find the job with matching ID
    const job = dummyJobs.recommendations.find(j => j.job_id === id);
    
    if (!job) {
      throw new Error(`Job with ID ${id} not found`);
    }
    
    // Transform the job data
    return {
      id: job.job_id,
      title: job.job_title,
      description: job.job_description,
      score: job.score,
      reason: job.reason,
      company: job.company,
      location: job.location,
      type: job.type
    };
  } catch (error) {
    console.error("Error loading job details:", error);
    throw error;
  }
};

// Keep your real API code commented for future use
/*
import axios from 'axios';

const API_BASE_URL = 'http://your-backend-url.com/api';

export const fetchJobs = async () => {
  try {
    const response = await axios.get(`${API_BASE_URL}/jobs`);
    
    const transformedJobs = response.data.recommendations.map(job => ({
      id: job.job_id,
      title: job.job_title,
      description: job.job_description,
      score: job.score,
      reason: job.reason,
      company: job.company || "Tech Company",
      location: job.location || "Remote", 
      type: job.type || "Internship"
    }));
    
    return transformedJobs;
  } catch (error) {
    console.error("Error fetching jobs:", error);
    throw error;
  }
};
*/