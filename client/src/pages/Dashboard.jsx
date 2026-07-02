import { useSelector } from 'react-redux';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  LineChart,
  Line
} from 'recharts';

function Dashboard() {
  const { user } = useSelector((state) => state.auth);

  // Placeholder data
  const publicationData = [
    { year: '2020', count: 12 },
    { year: '2021', count: 19 },
    { year: '2022', count: 15 },
    { year: '2023', count: 22 },
    { year: '2024', count: 30 },
  ];

  const citationData = [
    { month: 'Jan', citations: 40 },
    { month: 'Feb', citations: 60 },
    { month: 'Mar', citations: 80 },
    { month: 'Apr', citations: 120 },
    { month: 'May', citations: 200 },
  ];

  // Helper component for Widget Cards
  const WidgetCard = ({ title, value, colorClass }) => (
    <div className="p-6 bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700">
      <h3 className="text-sm font-medium text-gray-500 dark:text-gray-400">{title}</h3>
      <p className={`text-3xl font-bold mt-2 ${colorClass}`}>{value}</p>
    </div>
  );

  const renderAdminDashboard = () => (
    <>
      <div className="grid grid-cols-1 gap-6 mb-8 md:grid-cols-2 lg:grid-cols-5">
        <WidgetCard title="Total Faculty" value="124" colorClass="text-primary" />
        <WidgetCard title="Total Publications" value="1,240" colorClass="text-secondary" />
        <WidgetCard title="Total Projects" value="45" colorClass="text-warning" />
        <WidgetCard title="Total Grants" value="$2.4M" colorClass="text-success" />
        <WidgetCard title="Total Patents" value="18" colorClass="text-danger" />
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <div className="p-6 bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700">
          <h3 className="text-lg font-semibold mb-4 text-gray-800 dark:text-white">Publications by Year</h3>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={publicationData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#374151" opacity={0.2} />
                <XAxis dataKey="year" stroke="#6B7280" />
                <YAxis stroke="#6B7280" />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#1F2937', borderColor: '#374151', color: '#fff' }}
                  itemStyle={{ color: '#60A5FA' }}
                />
                <Bar dataKey="count" fill="var(--color-primary)" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="p-6 bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700">
          <h3 className="text-lg font-semibold mb-4 text-gray-800 dark:text-white">Citation Trends</h3>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={citationData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#374151" opacity={0.2} />
                <XAxis dataKey="month" stroke="#6B7280" />
                <YAxis stroke="#6B7280" />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#1F2937', borderColor: '#374151', color: '#fff' }}
                />
                <Line type="monotone" dataKey="citations" stroke="var(--color-secondary)" strokeWidth={3} dot={{ r: 4 }} activeDot={{ r: 6 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </>
  );

  const renderFacultyDashboard = () => (
    <>
      <div className="grid grid-cols-1 gap-6 mb-8 md:grid-cols-2 lg:grid-cols-4">
        <WidgetCard title="My Publications" value="24" colorClass="text-primary" />
        <WidgetCard title="My Projects" value="3" colorClass="text-secondary" />
        <WidgetCard title="Citations" value="342" colorClass="text-success" />
        <WidgetCard title="H-index" value="12" colorClass="text-warning" />
      </div>
      {/* Faculty specific charts can go here */}
      <div className="p-6 bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700">
        <h3 className="text-lg font-semibold mb-4 text-gray-800 dark:text-white">My Publication Trend</h3>
        <div className="h-72">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={publicationData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#374151" opacity={0.2} />
              <XAxis dataKey="year" stroke="#6B7280" />
              <YAxis stroke="#6B7280" />
              <Tooltip 
                contentStyle={{ backgroundColor: '#1F2937', borderColor: '#374151', color: '#fff' }}
                itemStyle={{ color: '#60A5FA' }}
              />
              <Bar dataKey="count" fill="var(--color-secondary)" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </>
  );

  const renderScholarDashboard = () => (
    <div className="grid grid-cols-1 gap-6 mb-8 md:grid-cols-3">
      <WidgetCard title="Assigned Projects" value="2" colorClass="text-primary" />
      <WidgetCard title="Submitted Papers" value="1" colorClass="text-secondary" />
      <WidgetCard title="Review Status" value="Pending" colorClass="text-warning" />
    </div>
  );

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Dashboard</h1>
        <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
          Overview and analytics for your account.
        </p>
      </div>

      {!user ? (
        <div className="p-4 text-yellow-700 bg-yellow-100 rounded-md">Please login to view your dashboard.</div>
      ) : (
        <>
          {user.role === 'Super Admin' && renderAdminDashboard()}
          {user.role === 'Faculty' && renderFacultyDashboard()}
          {user.role === 'Research Scholar' && renderScholarDashboard()}
          {user.role === 'Reviewer' && (
             <div className="grid grid-cols-1 gap-6 mb-8 md:grid-cols-2">
                <WidgetCard title="Pending Reviews" value="4" colorClass="text-warning" />
                <WidgetCard title="Completed Reviews" value="12" colorClass="text-success" />
             </div>
          )}
        </>
      )}
    </div>
  );
}

export default Dashboard;
