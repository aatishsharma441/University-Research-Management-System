import axios from 'axios';

const API_URL = 'http://localhost:5000/api/profile/';

// Get user profile
const getProfile = async (token) => {
  const config = {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  };
  const response = await axios.get(API_URL + 'me', config);
  return response.data;
};

// Create or update profile
const updateProfile = async (profileData, token) => {
  const config = {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  };
  const response = await axios.post(API_URL, profileData, config);
  return response.data;
};

const profileService = {
  getProfile,
  updateProfile,
};

export default profileService;
