import { useState, useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { getProfile, updateProfile, resetProfile } from '../redux/slices/profileSlice';

function Profile() {
  const dispatch = useDispatch();

  const { user } = useSelector((state) => state.auth);
  const { profile, isLoading, isSuccess, isError, message } = useSelector(
    (state) => state.profile
  );

  const [formData, setFormData] = useState({
    designation: '',
    department: '',
    researchInterests: '',
    orcid: '',
    googleScholarLink: '',
    researchGateLink: '',
    biography: '',
  });

  const [photoFile, setPhotoFile] = useState(null);

  useEffect(() => {
    dispatch(getProfile());
  }, [dispatch]);

  useEffect(() => {
    if (profile) {
      setFormData({
        designation: profile.designation || '',
        department: profile.department || '',
        researchInterests: profile.researchInterests ? profile.researchInterests.join(', ') : '',
        orcid: profile.orcid || '',
        googleScholarLink: profile.googleScholarLink || '',
        researchGateLink: profile.researchGateLink || '',
        biography: profile.biography || '',
      });
    }
  }, [profile]);

  useEffect(() => {
    if (isError) {
      // alert(message);
    }
    if (isSuccess) {
      // toast success
    }
    dispatch(resetProfile());
  }, [isError, isSuccess, message, dispatch]);

  const onChange = (e) => {
    setFormData((prevState) => ({
      ...prevState,
      [e.target.name]: e.target.value,
    }));
  };

  const onSubmit = (e) => {
    e.preventDefault();
    const data = new FormData();
    Object.keys(formData).forEach((key) => {
      data.append(key, formData[key]);
    });
    if (photoFile) {
      data.append('profilePhoto', photoFile);
    }
    dispatch(updateProfile(data));
  };

  if (isLoading && !profile) {
    return <div className="p-6">Loading profile...</div>;
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6 animate-in fade-in duration-500">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Research Profile</h1>
          <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
            Manage your personal and research information.
          </p>
        </div>
      </div>

      <div className="p-6 bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700">
        <form onSubmit={onSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            
            {/* User Details (Read Only usually, but let's just show it) */}
            <div className="md:col-span-2 flex items-center space-x-4 mb-4">
              <div className="h-20 w-20 rounded-full overflow-hidden bg-gray-200">
                <img src={profile?.profilePhoto || 'https://via.placeholder.com/150'} alt="Profile" className="h-full w-full object-cover" />
              </div>
              <div>
                <h2 className="text-xl font-bold text-gray-900 dark:text-white">{user?.name}</h2>
                <p className="text-sm text-gray-500 dark:text-gray-400">{user?.email} • {user?.role}</p>
              </div>
            </div>

            <div className="md:col-span-2 mb-4">
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Update Profile Picture</label>
              <input
                type="file"
                accept="image/*"
                onChange={(e) => setPhotoFile(e.target.files[0])}
                className="w-full mt-1 text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-md file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100 dark:text-gray-400"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Designation</label>
              <input
                type="text"
                name="designation"
                value={formData.designation}
                onChange={onChange}
                placeholder="e.g. Professor, Assistant Professor"
                className="w-full px-3 py-2 mt-1 border border-gray-300 rounded-md focus:outline-none focus:ring-primary focus:border-primary dark:bg-gray-700 dark:border-gray-600 dark:text-white"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Department</label>
              <input
                type="text"
                name="department"
                value={formData.department}
                onChange={onChange}
                placeholder="e.g. Computer Science"
                className="w-full px-3 py-2 mt-1 border border-gray-300 rounded-md focus:outline-none focus:ring-primary focus:border-primary dark:bg-gray-700 dark:border-gray-600 dark:text-white"
              />
            </div>

            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Research Interests (comma separated)</label>
              <input
                type="text"
                name="researchInterests"
                value={formData.researchInterests}
                onChange={onChange}
                placeholder="e.g. Artificial Intelligence, Machine Learning, Data Science"
                className="w-full px-3 py-2 mt-1 border border-gray-300 rounded-md focus:outline-none focus:ring-primary focus:border-primary dark:bg-gray-700 dark:border-gray-600 dark:text-white"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">ORCID</label>
              <input
                type="text"
                name="orcid"
                value={formData.orcid}
                onChange={onChange}
                placeholder="0000-0000-0000-0000"
                className="w-full px-3 py-2 mt-1 border border-gray-300 rounded-md focus:outline-none focus:ring-primary focus:border-primary dark:bg-gray-700 dark:border-gray-600 dark:text-white"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Google Scholar Link</label>
              <input
                type="url"
                name="googleScholarLink"
                value={formData.googleScholarLink}
                onChange={onChange}
                placeholder="https://scholar.google.com/citations?user=..."
                className="w-full px-3 py-2 mt-1 border border-gray-300 rounded-md focus:outline-none focus:ring-primary focus:border-primary dark:bg-gray-700 dark:border-gray-600 dark:text-white"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">ResearchGate Link</label>
              <input
                type="url"
                name="researchGateLink"
                value={formData.researchGateLink}
                onChange={onChange}
                placeholder="https://www.researchgate.net/profile/..."
                className="w-full px-3 py-2 mt-1 border border-gray-300 rounded-md focus:outline-none focus:ring-primary focus:border-primary dark:bg-gray-700 dark:border-gray-600 dark:text-white"
              />
            </div>

            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Biography</label>
              <textarea
                name="biography"
                value={formData.biography}
                onChange={onChange}
                rows={4}
                className="w-full px-3 py-2 mt-1 border border-gray-300 rounded-md focus:outline-none focus:ring-primary focus:border-primary dark:bg-gray-700 dark:border-gray-600 dark:text-white"
              />
            </div>
          </div>

          <div className="flex justify-end">
            <button
              type="submit"
              disabled={isLoading}
              className="px-6 py-2 text-sm font-medium text-white bg-primary rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary transition-colors disabled:opacity-50"
            >
              {isLoading ? 'Saving...' : 'Save Profile'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default Profile;
