import { useEffect, useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { getPublications, createPublication, reset } from '../redux/slices/publicationSlice';
import { FileText, ExternalLink, Download, X } from 'lucide-react';

function Publications() {
  const dispatch = useDispatch();
  const { publications, isLoading, isError, message } = useSelector((state) => state.publication);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    type: 'Journal Article',
    authors: '',
    publicationYear: new Date().getFullYear(),
    abstract: '',
    doi: '',
    keywords: ''
  });
  const [documentFile, setDocumentFile] = useState(null);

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
    if (documentFile) {
      data.append('document', documentFile);
    }
    dispatch(createPublication(data));
    setIsModalOpen(false);
    setFormData({
      title: '',
      type: 'Journal Article',
      authors: '',
      publicationYear: new Date().getFullYear(),
      abstract: '',
      doi: '',
      keywords: ''
    });
    setDocumentFile(null);
  };

  useEffect(() => {
    dispatch(getPublications());

    return () => {
      dispatch(reset());
    };
  }, [dispatch]);

  if (isLoading) {
    return <div className="p-6">Loading publications...</div>;
  }

  if (isError) {
    return <div className="p-6 text-red-500">Error: {message}</div>;
  }

  return (
    <div className="max-w-6xl mx-auto space-y-6 animate-in fade-in duration-500">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Publications</h1>
          <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
            Browse research publications from the university.
          </p>
        </div>
        <button 
          onClick={() => setIsModalOpen(true)}
          className="px-4 py-2 text-sm font-medium text-white bg-primary rounded-md hover:bg-blue-700 transition-colors"
        >
          Add Publication
        </button>
      </div>

      <div className="grid grid-cols-1 gap-6">
        {publications.length > 0 ? (
          publications.map((pub) => (
            <div key={pub._id} className="p-6 bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 flex flex-col md:flex-row md:items-start gap-4">
              <div className="flex-shrink-0">
                <div className="flex items-center justify-center w-12 h-12 rounded-lg bg-blue-50 dark:bg-blue-900/20 text-primary">
                  <FileText size={24} />
                </div>
              </div>
              <div className="flex-1">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white">{pub.title}</h3>
                  <span className="px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300">
                    {pub.type}
                  </span>
                </div>
                <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">
                  {pub.authors.join(', ')} ({pub.publicationYear})
                </p>
                {pub.abstract && (
                  <p className="mt-3 text-sm text-gray-500 dark:text-gray-400 line-clamp-2">
                    {pub.abstract}
                  </p>
                )}
                
                <div className="mt-4 flex items-center space-x-4">
                  {pub.doi && (
                    <a href={`https://doi.org/${pub.doi}`} target="_blank" rel="noreferrer" className="flex items-center text-sm text-primary hover:underline">
                      <ExternalLink size={16} className="mr-1" /> DOI
                    </a>
                  )}
                  {pub.documentUrl && (
                    <a href={pub.documentUrl} target="_blank" rel="noreferrer" className="flex items-center text-sm text-secondary hover:underline">
                      <Download size={16} className="mr-1" /> Full Text PDF
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))
        ) : (
          <div className="p-12 text-center bg-white dark:bg-gray-800 rounded-xl border border-gray-100 dark:border-gray-700">
            <FileText size={48} className="mx-auto text-gray-400 mb-4" />
            <h3 className="text-lg font-medium text-gray-900 dark:text-white">No publications found</h3>
            <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">Get started by adding a new publication.</p>
          </div>
        )}
      </div>

      {/* Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center overflow-auto bg-black bg-opacity-50 p-4">
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg w-full max-w-2xl max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between p-6 border-b border-gray-100 dark:border-gray-700">
              <h2 className="text-xl font-semibold text-gray-900 dark:text-white">Add New Publication</h2>
              <button onClick={() => setIsModalOpen(false)} className="text-gray-400 hover:text-gray-500">
                <X size={24} />
              </button>
            </div>
            <form onSubmit={onSubmit} className="p-6 space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Title*</label>
                <input required type="text" name="title" value={formData.title} onChange={onChange} className="w-full px-3 py-2 mt-1 border border-gray-300 rounded-md dark:bg-gray-700 dark:border-gray-600 dark:text-white focus:outline-none focus:ring-primary focus:border-primary" />
              </div>
              <div className="grid grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Type*</label>
                  <select name="type" value={formData.type} onChange={onChange} className="w-full px-3 py-2 mt-1 border border-gray-300 rounded-md dark:bg-gray-700 dark:border-gray-600 dark:text-white focus:outline-none focus:ring-primary focus:border-primary">
                    <option value="Journal Article">Journal Article</option>
                    <option value="Conference Paper">Conference Paper</option>
                    <option value="Book Chapter">Book Chapter</option>
                    <option value="Book">Book</option>
                    <option value="Patent">Patent</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Year*</label>
                  <input required type="number" name="publicationYear" value={formData.publicationYear} onChange={onChange} className="w-full px-3 py-2 mt-1 border border-gray-300 rounded-md dark:bg-gray-700 dark:border-gray-600 dark:text-white focus:outline-none focus:ring-primary focus:border-primary" />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Authors* (comma separated)</label>
                <input required type="text" name="authors" value={formData.authors} onChange={onChange} className="w-full px-3 py-2 mt-1 border border-gray-300 rounded-md dark:bg-gray-700 dark:border-gray-600 dark:text-white focus:outline-none focus:ring-primary focus:border-primary" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">DOI / Link</label>
                <input type="text" name="doi" value={formData.doi} onChange={onChange} className="w-full px-3 py-2 mt-1 border border-gray-300 rounded-md dark:bg-gray-700 dark:border-gray-600 dark:text-white focus:outline-none focus:ring-primary focus:border-primary" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Keywords (comma separated)</label>
                <input type="text" name="keywords" value={formData.keywords} onChange={onChange} className="w-full px-3 py-2 mt-1 border border-gray-300 rounded-md dark:bg-gray-700 dark:border-gray-600 dark:text-white focus:outline-none focus:ring-primary focus:border-primary" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Abstract</label>
                <textarea name="abstract" value={formData.abstract} onChange={onChange} rows={3} className="w-full px-3 py-2 mt-1 border border-gray-300 rounded-md dark:bg-gray-700 dark:border-gray-600 dark:text-white focus:outline-none focus:ring-primary focus:border-primary"></textarea>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Document (Optional PDF)</label>
                <input type="file" accept=".pdf,.doc,.docx" onChange={(e) => setDocumentFile(e.target.files[0])} className="w-full mt-1 text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-md file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100 dark:text-gray-400" />
              </div>
              <div className="flex justify-end space-x-3 pt-4 border-t border-gray-100 dark:border-gray-700">
                <button type="button" onClick={() => setIsModalOpen(false)} className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50 dark:bg-gray-800 dark:text-gray-300 dark:border-gray-600 dark:hover:bg-gray-700">Cancel</button>
                <button type="submit" className="px-4 py-2 text-sm font-medium text-white bg-primary rounded-md hover:bg-blue-700">Save Publication</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default Publications;
