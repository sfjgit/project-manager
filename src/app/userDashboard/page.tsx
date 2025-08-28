"use client"

import React, { useState } from 'react';
import { 
  BarChart3, 
  Calendar, 
  CheckCircle2, 
  Clock, 
  FileText, 
  FolderOpen, 
  Plus, 
  Search, 
  Settings, 
  Upload, 
  User,
  Users,
  Activity,
  Bell,
  Filter,
  MoreHorizontal,
  AlertCircle,
  TrendingUp,
  Target,
  Award
} from 'lucide-react';

// Mock data for contributor
const mockContributor = {
  id: '2',
  name: 'Sarah Johnson',
  email: 'sarah@example.com',
  role: 'CONTRIBUTOR' as const
};

const contributorStats = {
  assignedTasks: 8,
  completedTasks: 15,
  pendingTasks: 8,
  myProjects: 3,
  totalUploads: 12,
  thisWeekCompleted: 4
};

const myAssignedTasks = [
  {
    id: '1',
    title: 'Design User Profile Page',
    status: 'IN_PROGRESS',
    priority: 'HIGH',
    deadline: '2024-01-22',
    project: { title: 'Website Redesign', id: '1' },
    description: 'Create wireframes and mockups for the user profile page'
  },
  {
    id: '2',
    title: 'Write API Documentation',
    status: 'TODO',
    priority: 'MEDIUM',
    deadline: '2024-01-25',
    project: { title: 'Mobile Application', id: '2' },
    description: 'Document all REST API endpoints'
  },
  {
    id: '3',
    title: 'Fix Login Bug',
    status: 'REVIEW',
    priority: 'URGENT',
    deadline: '2024-01-20',
    project: { title: 'Website Redesign', id: '1' },
    description: 'Resolve authentication issue on login page'
  }
];

const myProjects = [
  {
    id: '1',
    title: 'Website Redesign',
    status: 'ACTIVE',
    myTasksCount: 5,
    totalTasks: 12,
    completedTasks: 3,
    role: 'UI/UX Designer'
  },
  {
    id: '2',
    title: 'Mobile Application',
    status: 'ACTIVE',
    myTasksCount: 3,
    totalTasks: 8,
    completedTasks: 2,
    role: 'Frontend Developer'
  }
];

const recentUploads = [
  {
    id: '1',
    filename: 'profile-mockups.pdf',
    size: '2.3 MB',
    createdAt: '2024-01-15T14:30:00Z',
    project: { title: 'Website Redesign' }
  },
  {
    id: '2',
    filename: 'api-specs.md',
    size: '156 KB',
    createdAt: '2024-01-15T11:15:00Z',
    project: { title: 'Mobile Application' }
  }
];

const upcomingDeadlines = [
  {
    id: '3',
    title: 'Fix Login Bug',
    deadline: '2024-01-20',
    daysLeft: 2,
    priority: 'URGENT',
    project: 'Website Redesign'
  },
  {
    id: '1',
    title: 'Design User Profile Page',
    deadline: '2024-01-22',
    daysLeft: 4,
    priority: 'HIGH',
    project: 'Website Redesign'
  }
];

// Utility functions
const formatDate = (dateString: string) => {
  return new Date(dateString).toLocaleDateString();
};

const formatFileSize = (size: string) => size;

const getStatusColor = (status: string) => {
  const colors = {
    ACTIVE: 'bg-green-100 text-green-800',
    COMPLETED: 'bg-blue-100 text-blue-800',
    TODO: 'bg-gray-100 text-gray-800',
    IN_PROGRESS: 'bg-blue-100 text-blue-800',
    REVIEW: 'bg-purple-100 text-purple-800',
    BLOCKED: 'bg-red-100 text-red-800'
  };
  return colors[status as keyof typeof colors] || 'bg-gray-100 text-gray-800';
};

const getPriorityColor = (priority: string) => {
  const colors = {
    LOW: 'bg-green-100 text-green-800',
    MEDIUM: 'bg-yellow-100 text-yellow-800',
    HIGH: 'bg-orange-100 text-orange-800',
    URGENT: 'bg-red-100 text-red-800'
  };
  return colors[priority as keyof typeof colors] || 'bg-gray-100 text-gray-800';
};

const getDaysLeftColor = (days: number) => {
  if (days <= 1) return 'text-red-600';
  if (days <= 3) return 'text-orange-600';
  if (days <= 7) return 'text-yellow-600';
  return 'text-green-600';
};

// Components
const Sidebar = ({ currentPage, onPageChange }: { currentPage: string; onPageChange: (page: string) => void }) => {
  const menuItems = [
    { id: 'dashboard', label: 'My Dashboard', icon: BarChart3 },
    { id: 'my-tasks', label: 'My Tasks', icon: CheckCircle2 },
    { id: 'my-projects', label: 'My Projects', icon: FolderOpen },
    { id: 'my-uploads', label: 'My Files', icon: FileText },
    { id: 'calendar', label: 'Calendar', icon: Calendar },
    { id: 'profile', label: 'Profile', icon: User },
    { id: 'settings', label: 'Settings', icon: Settings }
  ];

  return (
    <div className="w-64 bg-gray-900 text-white min-h-screen p-4">
      <div className="mb-8">
        <h1 className="text-xl font-bold">ContribTracker</h1>
        <p className="text-sm text-gray-400 mt-1">Contributor Portal</p>
      </div>
      <nav>
        {menuItems.map((item) => {
          const Icon = item.icon;
          return (
            <button
              key={item.id}
              onClick={() => onPageChange(item.id)}
              className={`w-full flex items-center space-x-3 px-3 py-2 rounded-lg mb-2 text-left transition-colors ${
                currentPage === item.id 
                  ? 'bg-blue-600 text-white' 
                  : 'hover:bg-gray-800'
              }`}
            >
              <Icon size={20} />
              <span>{item.label}</span>
            </button>
          );
        })}
      </nav>
    </div>
  );
};

const Header = () => {
  return (
    <header className="bg-white border-b border-gray-200 px-6 py-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
            <input
              type="text"
              placeholder="Search my tasks, projects..."
              className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
        </div>
        <div className="flex items-center space-x-4">
          <button className="p-2 text-gray-500 hover:text-gray-700 relative">
            <Bell size={20} />
            <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
              3
            </span>
          </button>
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-purple-500 rounded-full flex items-center justify-center text-white text-sm font-medium">
              {mockContributor.name.split(' ').map(n => n[0]).join('')}
            </div>
            <div className="text-left">
              <div className="font-medium">{mockContributor.name}</div>
              <div className="text-xs text-gray-500">Contributor</div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

const StatCard = ({ title, value, icon: Icon, color, subtitle }: { 
  title: string; 
  value: number; 
  icon: any; 
  color: string; 
  subtitle?: string 
}) => {
  return (
    <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-gray-600">{title}</p>
          <p className="text-3xl font-bold text-gray-900 mt-2">{value}</p>
          {subtitle && <p className="text-xs text-gray-500 mt-1">{subtitle}</p>}
        </div>
        <div className={`p-3 rounded-full ${color}`}>
          <Icon size={24} className="text-white" />
        </div>
      </div>
    </div>
  );
};

const TaskCard = ({ task, showProject = true }: { task: any; showProject?: boolean }) => {
  return (
    <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200 hover:shadow-md transition-shadow">
      <div className="flex items-start justify-between mb-3">
        <div className="flex-1">
          <h4 className="font-medium text-gray-900">{task.title}</h4>
          {showProject && <p className="text-sm text-gray-600 mt-1">{task.project.title}</p>}
          {task.description && (
            <p className="text-sm text-gray-500 mt-2 line-clamp-2">{task.description}</p>
          )}
        </div>
        <div className="flex space-x-2 flex-shrink-0">
          <span className={`px-2 py-1 text-xs font-medium rounded-full ${getPriorityColor(task.priority)}`}>
            {task.priority}
          </span>
          <span className={`px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(task.status)}`}>
            {task.status.replace('_', ' ')}
          </span>
        </div>
      </div>
      {task.deadline && (
        <div className="flex items-center justify-between text-sm">
          <div className="flex items-center text-gray-600">
            <Clock size={16} className="mr-1" />
            Due: {formatDate(task.deadline)}
          </div>
          <button className="text-blue-600 hover:text-blue-800 font-medium">
            View Details
          </button>
        </div>
      )}
    </div>
  );
};

const ProjectProgressCard = ({ project }: { project: any }) => {
  const progress = (project.completedTasks / project.totalTasks) * 100;
  
  return (
    <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
      <div className="flex items-start justify-between mb-4">
        <div>
          <h3 className="text-lg font-semibold text-gray-900">{project.title}</h3>
          <p className="text-sm text-gray-600 mt-1">My Role: {project.role}</p>
        </div>
        <span className={`px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(project.status)}`}>
          {project.status}
        </span>
      </div>
      
      <div className="mb-4">
        <div className="flex justify-between text-sm text-gray-600 mb-2">
          <span>Progress</span>
          <span>{Math.round(progress)}%</span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2">
          <div 
            className="bg-blue-600 h-2 rounded-full transition-all duration-300" 
            style={{ width: `${progress}%` }}
          ></div>
        </div>
      </div>
      
      <div className="flex items-center justify-between text-sm text-gray-600">
        <div>
          <span className="font-medium text-gray-900">{project.myTasksCount}</span> my tasks
        </div>
        <div>
          <span className="font-medium text-gray-900">{project.completedTasks}</span>/{project.totalTasks} completed
        </div>
      </div>
    </div>
  );
};

const DeadlineAlert = ({ task }: { task: any }) => {
  return (
    <div className="flex items-center space-x-3 p-3 bg-orange-50 border border-orange-200 rounded-lg">
      <AlertCircle className="text-orange-600 flex-shrink-0" size={20} />
      <div className="flex-1">
        <p className="text-sm font-medium text-gray-900">{task.title}</p>
        <p className="text-xs text-gray-600">{task.project}</p>
      </div>
      <div className="text-right">
        <p className={`text-sm font-medium ${getDaysLeftColor(task.daysLeft)}`}>
          {task.daysLeft} days left
        </p>
        <span className={`px-2 py-1 text-xs font-medium rounded-full ${getPriorityColor(task.priority)}`}>
          {task.priority}
        </span>
      </div>
    </div>
  );
};

const RecentUploadCard = ({ upload }: { upload: any }) => {
  return (
    <div className="flex items-center space-x-3 p-3 bg-white rounded-lg border border-gray-200">
      <div className="p-2 bg-blue-100 rounded-lg">
        <FileText className="text-blue-600" size={20} />
      </div>
      <div className="flex-1">
        <p className="text-sm font-medium text-gray-900">{upload.filename}</p>
        <p className="text-xs text-gray-600">{upload.project.title}</p>
      </div>
      <div className="text-right text-xs text-gray-500">
        <p>{formatFileSize(upload.size)}</p>
        <p>{formatDate(upload.createdAt)}</p>
      </div>
    </div>
  );
};

const DashboardPage = () => {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-900">My Dashboard</h2>
        <p className="text-gray-600 mt-1">Welcome back, {mockContributor.name}</p>
      </div>
      
      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard 
          title="Assigned Tasks" 
          value={contributorStats.assignedTasks} 
          icon={Target} 
          color="bg-blue-500" 
        />
        <StatCard 
          title="Completed Tasks" 
          value={contributorStats.completedTasks} 
          icon={CheckCircle2} 
          color="bg-green-500" 
          subtitle="Total completed"
        />
        <StatCard 
          title="My Projects" 
          value={contributorStats.myProjects} 
          icon={FolderOpen} 
          color="bg-purple-500" 
        />
        <StatCard 
          title="This Week" 
          value={contributorStats.thisWeekCompleted} 
          icon={TrendingUp} 
          color="bg-indigo-500" 
          subtitle="Tasks completed"
        />
      </div>

      {/* Deadline Alerts */}
      {upcomingDeadlines.length > 0 && (
        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900 flex items-center">
              <AlertCircle className="mr-2 text-orange-600" size={20} />
              Upcoming Deadlines
            </h3>
          </div>
          <div className="space-y-3">
            {upcomingDeadlines.map((task) => (
              <DeadlineAlert key={task.id} task={task} />
            ))}
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* My Current Tasks */}
        <div className="lg:col-span-2 space-y-6">
          <div>
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold">My Current Tasks</h3>
              <button className="text-blue-600 hover:text-blue-800 text-sm font-medium">
                View All →
              </button>
            </div>
            <div className="grid gap-4">
              {myAssignedTasks.slice(0, 3).map((task) => (
                <TaskCard key={task.id} task={task} />
              ))}
            </div>
          </div>

          {/* My Projects */}
          <div>
            <h3 className="text-lg font-semibold mb-4">My Projects</h3>
            <div className="grid gap-4">
              {myProjects.map((project) => (
                <ProjectProgressCard key={project.id} project={project} />
              ))}
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Recent Uploads */}
          <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold">Recent Uploads</h3>
              <button className="bg-blue-600 text-white px-3 py-1 rounded text-sm hover:bg-blue-700 flex items-center">
                <Upload size={16} className="mr-1" />
                Upload
              </button>
            </div>
            <div className="space-y-3">
              {recentUploads.map((upload) => (
                <RecentUploadCard key={upload.id} upload={upload} />
              ))}
            </div>
          </div>

          {/* Quick Actions */}
          <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
            <h3 className="text-lg font-semibold mb-4">Quick Actions</h3>
            <div className="space-y-2">
              <button className="w-full text-left p-3 rounded-lg hover:bg-gray-50 flex items-center">
                <Plus className="mr-3 text-gray-600" size={16} />
                Create New Task
              </button>
              <button className="w-full text-left p-3 rounded-lg hover:bg-gray-50 flex items-center">
                <Upload className="mr-3 text-gray-600" size={16} />
                Upload File
              </button>
              <button className="w-full text-left p-3 rounded-lg hover:bg-gray-50 flex items-center">
                <Calendar className="mr-3 text-gray-600" size={16} />
                View Calendar
              </button>
            </div>
          </div>

          {/* Achievement */}
          <div className="bg-gradient-to-r from-purple-500 to-indigo-600 p-6 rounded-lg text-white">
            <div className="flex items-center mb-3">
              <Award className="mr-2" size={24} />
              <h3 className="text-lg font-semibold">Great Work!</h3>
            </div>
            <p className="text-sm opacity-90">
              You have completed {contributorStats.thisWeekCompleted} tasks this week. Keep up the excellent work!
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

// Removed MyTasksPage component

// Main App Component
export default function ContributorDashboard() {
  const [currentPage, setCurrentPage] = useState('dashboard');

  const renderPage = () => {
    switch (currentPage) {
      case 'my-tasks':
        return <div className="text-gray-600">My Tasks page - Coming soon</div>;
      case 'my-projects':
        return <div className="text-gray-600">My Projects page - Coming soon</div>;
      case 'my-uploads':
        return <div className="text-gray-600">My Files page - Coming soon</div>;
      case 'calendar':
        return <div className="text-gray-600">Calendar page - Coming soon</div>;
      case 'profile':
        return <div className="text-gray-600">Profile page - Coming soon</div>;
      case 'settings':
        return <div className="text-gray-600">Settings page - Coming soon</div>;
      default:
        return <DashboardPage />;
    }
  };

  return (
    <div className="flex h-screen bg-gray-50">
      <Sidebar currentPage={currentPage} onPageChange={setCurrentPage} />
      <div className="flex-1 flex flex-col">
        <Header />
        <main className="flex-1 p-6 overflow-auto">
          {renderPage()}
        </main>
      </div>
    </div>
  );
}









