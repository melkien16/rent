import React, { useState } from "react";
import { Sidebar } from "./Sidebar";
import { DashboardHeader } from "./DashboardHeader";
import { AdminOverview } from "./admin/AdminOverview";
import {
  ResponsiveLayout,
  ResponsiveGrid,
  StatCard,
  FilterBar,
  DataTable,
  Modal,
} from "./ui";
import {
  BarChart3,
  TrendingUp,
  Users,
  DollarSign,
  Calendar,
  MessageSquare,
  AlertTriangle,
  CheckCircle,
  Clock,
  Star,
  Eye,
  Download,
  Filter,
  Search,
  Send,
  Phone,
  Mail,
  MapPin,
  Package,
  Shield,
  Settings,
  Crown,
  FileText,
  CreditCard,
  Building,
  UserCheck,
  UserX,
  Award,
  Zap,
  Lock,
  Globe,
  Bell,
  Activity,
  PieChart,
  Target,
  TrendingDown,
  Plus,
  Edit,
  Trash2,
  MoreHorizontal,
  ExternalLink,
  Copy,
  Check,
  X,
  Info,
  HelpCircle,
  Database,
  Server,
  Key,
  Fingerprint,
  Monitor,
  Smartphone,
  Tablet,
  Wifi,
  WifiOff,
  Volume2,
  VolumeX,
  Sun,
  Moon,
  Palette,
  Languages,
  Flag,
  Heart,
  ThumbsUp,
  ThumbsDown,
  MessageCircle,
  FileImage,
  FileVideo,
  FileAudio,
  File,
  Folder,
  Archive,
  Tag,
  Hash,
  AtSign,
  Hash as HashIcon,
  Hash as HashIcon2,
  List,
  UserPlus,
} from "lucide-react";

// Mock data for admin sections
const mockUsers = [
  {
    id: 1,
    name: "John Doe",
    email: "john@example.com",
    avatar: "https://i.pravatar.cc/150?img=1",
    phone: "+1 (555) 123-4567",
    location: "New York, USA",
    lastLogin: "2024-03-20 10:30 AM",
    role: "user",
    status: "active",
    joinDate: "2024-01-15",
  },
  {
    id: 2,
    name: "Jane Smith",
    email: "jane@example.com",
    avatar: "https://i.pravatar.cc/150?img=2",
    phone: "+1 (555) 987-6543",
    location: "Los Angeles, USA",
    lastLogin: "2024-03-19 08:15 PM",
    role: "user",
    status: "active",
    joinDate: "2024-01-20",
  },
  {
    id: 3,
    name: "Bob Johnson",
    email: "bob@example.com",
    avatar: "https://i.pravatar.cc/150?img=3",
    phone: "+1 (555) 222-3333",
    location: "Chicago, USA",
    lastLogin: "2024-03-18 02:45 PM",
    role: "admin",
    status: "active",
    joinDate: "2024-01-10",
  },
  {
    id: 4,
    name: "Alice Brown",
    email: "alice@example.com",
    avatar: "https://i.pravatar.cc/150?img=4",
    phone: "+1 (555) 444-5555",
    location: "Miami, USA",
    lastLogin: "2024-03-17 11:20 AM",
    role: "user",
    status: "suspended",
    joinDate: "2024-01-25",
  },
];

// Enhanced mockBookings with more fields
const mockBookings = [
  {
    id: 1,
    user: "John Doe",
    userAvatar: "https://i.pravatar.cc/150?img=1",
    item: "Drill Set",
    itemImage:
      "https://images.pexels.com/photos/209230/pexels-photo-209230.jpeg?auto=compress&w=150",
    startDate: "2024-02-01",
    endDate: "2024-02-03",
    status: "confirmed",
    amount: 45,
    location: "New York, USA",
    createdAt: "2024-01-28",
    notes: "Handle with care.",
  },
  {
    id: 2,
    user: "Jane Smith",
    userAvatar: "https://i.pravatar.cc/150?img=2",
    item: "Ladder",
    itemImage:
      "https://images.pexels.com/photos/159220/ladders-ladder-steps-metal-159220.jpeg?auto=compress&w=150",
    startDate: "2024-02-05",
    endDate: "2024-02-07",
    status: "pending",
    amount: 30,
    location: "Los Angeles, USA",
    createdAt: "2024-02-01",
    notes: "Deliver to back entrance.",
  },
  {
    id: 3,
    user: "Bob Johnson",
    userAvatar: "https://i.pravatar.cc/150?img=3",
    item: "Power Saw",
    itemImage:
      "https://images.pexels.com/photos/209230/pexels-photo-209230.jpeg?auto=compress&w=150",
    startDate: "2024-02-10",
    endDate: "2024-02-12",
    status: "completed",
    amount: 60,
    location: "Chicago, USA",
    createdAt: "2024-02-05",
    notes: "Returned in good condition.",
  },
  {
    id: 4,
    user: "Alice Brown",
    userAvatar: "https://i.pravatar.cc/150?img=4",
    item: "Tool Kit",
    itemImage:
      "https://images.pexels.com/photos/209230/pexels-photo-209230.jpeg?auto=compress&w=150",
    startDate: "2024-02-15",
    endDate: "2024-02-17",
    status: "cancelled",
    amount: 25,
    location: "Miami, USA",
    createdAt: "2024-02-10",
    notes: "Cancelled by user.",
  },
];

// Enhanced mockItems with more fields
const mockItems = [
  {
    id: 1,
    name: "Drill Set",
    image:
      "https://images.pexels.com/photos/209230/pexels-photo-209230.jpeg?auto=compress&w=150",
    owner: "John Doe",
    ownerAvatar: "https://i.pravatar.cc/150?img=1",
    category: "Power Tools",
    status: "active",
    price: 15,
    location: "New York, USA",
    createdAt: "2024-01-10",
    description: "High-quality drill set for all your DIY needs.",
    inventoryCount: 8,
    qualityVerified: true,
    qualityFlagged: false,
    rentalCount: 25,
  },
  {
    id: 2,
    name: "Ladder",
    image:
      "https://images.pexels.com/photos/159220/ladders-ladder-steps-metal-159220.jpeg?auto=compress&w=150",
    owner: "Jane Smith",
    ownerAvatar: "https://i.pravatar.cc/150?img=2",
    category: "Safety Equipment",
    status: "active",
    price: 10,
    location: "Los Angeles, USA",
    createdAt: "2024-01-15",
    description: "Sturdy ladder for indoor and outdoor use.",
    inventoryCount: 3,
    qualityVerified: false,
    qualityFlagged: false,
    rentalCount: 18,
  },
  {
    id: 3,
    name: "Power Saw",
    image:
      "https://images.pexels.com/photos/209230/pexels-photo-209230.jpeg?auto=compress&w=150",
    owner: "Bob Johnson",
    ownerAvatar: "https://i.pravatar.cc/150?img=3",
    category: "Power Tools",
    status: "pending",
    price: 20,
    location: "Chicago, USA",
    createdAt: "2024-01-20",
    description: "Electric power saw for precision cutting.",
    inventoryCount: 0,
    qualityVerified: false,
    qualityFlagged: true,
    rentalCount: 12,
  },
  {
    id: 4,
    name: "Tool Kit",
    image:
      "https://images.pexels.com/photos/209230/pexels-photo-209230.jpeg?auto=compress&w=150",
    owner: "Alice Brown",
    ownerAvatar: "https://i.pravatar.cc/150?img=4",
    category: "Hand Tools",
    status: "suspended",
    price: 8,
    location: "Miami, USA",
    createdAt: "2024-01-25",
    description: "Comprehensive tool kit for home repairs.",
    inventoryCount: 15,
    qualityVerified: true,
    qualityFlagged: false,
    rentalCount: 32,
  },
];

// Analytics data
const analyticsData = {
  revenue: { current: 15420, previous: 12850, change: 20.1 },
  bookings: { current: 342, previous: 298, change: 14.8 },
  users: { current: 1247, previous: 1156, change: 7.9 },
  items: { current: 567, previous: 523, change: 8.4 },
  monthlyRevenue: [12500, 13200, 14100, 13800, 15200, 15420],
  topCategories: [
    { name: "Power Tools", revenue: 5200, bookings: 89 },
    { name: "Safety Equipment", revenue: 3800, bookings: 67 },
    { name: "Hand Tools", revenue: 2900, bookings: 45 },
    { name: "Garden Tools", revenue: 2100, bookings: 38 },
    { name: "Cleaning Tools", revenue: 1420, bookings: 23 },
  ],
  userGrowth: [156, 189, 234, 267, 298, 342],
  topLocations: [
    { city: "New York", revenue: 4200, users: 234 },
    { city: "Los Angeles", revenue: 3800, users: 198 },
    { city: "Chicago", revenue: 2900, users: 156 },
    { city: "Miami", revenue: 2100, users: 134 },
    { city: "Seattle", revenue: 1800, users: 98 },
  ],
};

// Enhanced mockMessagesSupport with more fields
const mockMessagesSupport = [
  {
    id: 1,
    user: "John Doe",
    userAvatar: "https://i.pravatar.cc/150?img=1",
    subject: "Payment not processed",
    status: "open",
    lastMessage: "Can you check my payment?",
    lastUpdated: "2024-03-20 10:30 AM",
    messages: [
      {
        sender: "user",
        text: "Can you check my payment?",
        time: "2024-03-20 10:30 AM",
      },
      {
        sender: "admin",
        text: "We are looking into it.",
        time: "2024-03-20 11:00 AM",
      },
    ],
  },
  {
    id: 2,
    user: "Jane Smith",
    userAvatar: "https://i.pravatar.cc/150?img=2",
    subject: "App not loading",
    status: "in-progress",
    lastMessage: "Still not working on my phone.",
    lastUpdated: "2024-03-19 09:30 AM",
    messages: [
      {
        sender: "user",
        text: "App keeps crashing.",
        time: "2024-03-19 08:15 AM",
      },
      {
        sender: "admin",
        text: "What device are you using?",
        time: "2024-03-19 08:30 AM",
      },
      {
        sender: "user",
        text: "iPhone 13, iOS 17.2",
        time: "2024-03-19 09:30 AM",
      },
    ],
  },
  {
    id: 3,
    user: "Bob Johnson",
    userAvatar: "https://i.pravatar.cc/150?img=3",
    subject: "Booking issue",
    status: "resolved",
    lastMessage: "Thank you for fixing!",
    lastUpdated: "2024-03-18 02:45 PM",
    messages: [
      {
        sender: "user",
        text: "Booking not showing up.",
        time: "2024-03-18 02:00 PM",
      },
      { sender: "admin", text: "Issue resolved.", time: "2024-03-18 02:45 PM" },
    ],
  },
];

const ChartCard = ({ title, children, className = "" }) => (
  <div
    className={`bg-white/5 rounded-xl border border-white/10 p-6 ${className}`}
  >
    <h3 className="text-lg font-semibold text-white mb-4">{title}</h3>
    {children}
  </div>
);

const AnalyticsInsights = () => {
  const [timeRange, setTimeRange] = useState("30d");
  const [selectedMetric, setSelectedMetric] = useState("revenue");

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold text-white">
            Analytics & Insights
          </h2>
          <p className="text-gray-400">
            Monitor platform performance and user behavior
          </p>
        </div>
        <div className="flex gap-2">
          <select
            value={timeRange}
            onChange={(e) => setTimeRange(e.target.value)}
            className="px-4 py-2 rounded-lg bg-white/10 border border-white/20 text-white focus:outline-none focus:border-emerald-400"
          >
            <option value="7d">Last 7 days</option>
            <option value="30d">Last 30 days</option>
            <option value="90d">Last 90 days</option>
            <option value="1y">Last year</option>
          </select>
          <button className="px-4 py-2 bg-emerald-400 text-black rounded-lg hover:bg-emerald-500 transition-colors flex items-center gap-2">
            <Download className="w-4 h-4" />
            Export
          </button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title="Total Revenue"
          value={analyticsData.revenue.current}
          change={analyticsData.revenue.change}
          icon={DollarSign}
          color="emerald"
        />
        <StatCard
          title="Total Bookings"
          value={analyticsData.bookings.current}
          change={analyticsData.bookings.change}
          icon={Calendar}
          color="blue"
        />
        <StatCard
          title="Active Users"
          value={analyticsData.users.current}
          change={analyticsData.users.change}
          icon={Users}
          color="purple"
        />
        <StatCard
          title="Active Items"
          value={analyticsData.items.current}
          change={analyticsData.items.change}
          icon={BarChart3}
          color="yellow"
        />
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Revenue Chart */}
        <ChartCard title="Revenue Trend">
          <div className="h-64 flex items-end justify-between space-x-2">
            {analyticsData.monthlyRevenue.map((value, index) => (
              <div key={index} className="flex-1 flex flex-col items-center">
                <div
                  className="w-full bg-gradient-to-t from-emerald-400 to-emerald-600 rounded-t"
                  style={{
                    height: `${
                      (value / Math.max(...analyticsData.monthlyRevenue)) * 200
                    }px`,
                  }}
                />
                <span className="text-xs text-gray-400 mt-2">
                  {["Jan", "Feb", "Mar", "Apr", "May", "Jun"][index]}
                </span>
              </div>
            ))}
          </div>
        </ChartCard>

        {/* Top Categories */}
        <ChartCard title="Top Categories by Revenue">
          <div className="space-y-4">
            {analyticsData.topCategories.map((category, index) => (
              <div
                key={category.name}
                className="flex items-center justify-between"
              >
                <div className="flex items-center space-x-3">
                  <div className="w-3 h-3 rounded-full bg-emerald-400" />
                  <span className="text-white font-medium">
                    {category.name}
                  </span>
                </div>
                <div className="text-right">
                  <div className="text-white font-semibold">
                    ${category.revenue.toLocaleString()}
                  </div>
                  <div className="text-gray-400 text-sm">
                    {category.bookings} bookings
                  </div>
                </div>
              </div>
            ))}
          </div>
        </ChartCard>
      </div>

      {/* Additional Insights */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Top Locations */}
        <ChartCard title="Top Performing Locations">
          <div className="space-y-4">
            {analyticsData.topLocations.map((location, index) => (
              <div
                key={location.city}
                className="flex items-center justify-between p-3 bg-white/5 rounded-lg"
              >
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-emerald-400/20 rounded-full flex items-center justify-center">
                    <MapPin className="w-4 h-4 text-emerald-400" />
                  </div>
                  <div>
                    <div className="text-white font-medium">
                      {location.city}
                    </div>
                    <div className="text-gray-400 text-sm">
                      {location.users} users
                    </div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-white font-semibold">
                    ${location.revenue.toLocaleString()}
                  </div>
                  <div className="text-emerald-400 text-sm">Revenue</div>
                </div>
              </div>
            ))}
          </div>
        </ChartCard>

        {/* User Growth */}
        <ChartCard title="User Growth">
          <div className="h-64 flex items-end justify-between space-x-2">
            {analyticsData.userGrowth.map((value, index) => (
              <div key={index} className="flex-1 flex flex-col items-center">
                <div
                  className="w-full bg-gradient-to-t from-blue-400 to-blue-600 rounded-t"
                  style={{
                    height: `${
                      (value / Math.max(...analyticsData.userGrowth)) * 200
                    }px`,
                  }}
                />
                <span className="text-xs text-gray-400 mt-2">
                  {["Jan", "Feb", "Mar", "Apr", "May", "Jun"][index]}
                </span>
              </div>
            ))}
          </div>
        </ChartCard>
      </div>
    </div>
  );
};

// Enhanced MessagesSupport component
const MessagesSupport = () => {
  const [messages, setMessages] = useState(mockMessagesSupport);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [selectedMessage, setSelectedMessage] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [reply, setReply] = useState("");

  const totalConversations = messages.length;
  const openConversations = messages.filter((m) => m.status === "open").length;
  const inProgressConversations = messages.filter(
    (m) => m.status === "in-progress"
  ).length;
  const resolvedConversations = messages.filter(
    (m) => m.status === "resolved"
  ).length;

  const filteredMessages = messages.filter((msg) => {
    const matchesSearch =
      msg.user.toLowerCase().includes(searchTerm.toLowerCase()) ||
      msg.subject.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === "all" || msg.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const handleStatusChange = (msgId, newStatus) => {
    setMessages(
      messages.map((msg) =>
        msg.id === msgId ? { ...msg, status: newStatus } : msg
      )
    );
  };

  const handleOpenMessage = (msg) => {
    setSelectedMessage(msg);
    setShowModal(true);
    setReply("");
  };

  const handleSendReply = () => {
    if (!reply.trim()) return;
    setMessages(
      messages.map((msg) =>
        msg.id === selectedMessage.id
          ? {
              ...msg,
              messages: [
                ...msg.messages,
                {
                  sender: "admin",
                  text: reply,
                  time: new Date().toLocaleString(),
                },
              ],
              lastMessage: reply,
              lastUpdated: new Date().toLocaleString(),
            }
          : msg
      )
    );
    setReply("");
  };

  const handleDelete = (msgId) => {
    setMessages(messages.filter((msg) => msg.id !== msgId));
    setShowModal(false);
    setSelectedMessage(null);
  };

  return (
    <div className="space-y-8">
      {/* Stats Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        <div className="bg-gradient-to-br from-blue-400/20 to-blue-600/20 rounded-2xl border border-blue-400/30 p-6 hover:scale-105 transition-all duration-300">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-blue-400 text-sm font-medium">
                Total Conversations
              </p>
              <p className="text-3xl font-bold text-white">
                {totalConversations}
              </p>
              <p className="text-blue-400 text-sm flex items-center gap-1">
                <MessageSquare className="w-4 h-4" />
                All
              </p>
            </div>
            <div className="w-12 h-12 bg-blue-400/20 rounded-xl flex items-center justify-center">
              <MessageSquare className="w-6 h-6 text-blue-400" />
            </div>
          </div>
        </div>
        <div className="bg-gradient-to-br from-green-400/20 to-green-600/20 rounded-2xl border border-green-400/30 p-6 hover:scale-105 transition-all duration-300">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-green-400 text-sm font-medium">Open</p>
              <p className="text-3xl font-bold text-white">
                {openConversations}
              </p>
              <p className="text-green-400 text-sm flex items-center gap-1">
                <Mail className="w-4 h-4" />
                Open
              </p>
            </div>
            <div className="w-12 h-12 bg-green-400/20 rounded-xl flex items-center justify-center">
              <Mail className="w-6 h-6 text-green-400" />
            </div>
          </div>
        </div>
        <div className="bg-gradient-to-br from-yellow-400/20 to-yellow-600/20 rounded-2xl border border-yellow-400/30 p-6 hover:scale-105 transition-all duration-300">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-yellow-400 text-sm font-medium">In Progress</p>
              <p className="text-3xl font-bold text-white">
                {inProgressConversations}
              </p>
              <p className="text-yellow-400 text-sm flex items-center gap-1">
                <Clock className="w-4 h-4" />
                In Progress
              </p>
            </div>
            <div className="w-12 h-12 bg-yellow-400/20 rounded-xl flex items-center justify-center">
              <Clock className="w-6 h-6 text-yellow-400" />
            </div>
          </div>
        </div>
        <div className="bg-gradient-to-br from-purple-400/20 to-purple-600/20 rounded-2xl border border-purple-400/30 p-6 hover:scale-105 transition-all duration-300">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-purple-400 text-sm font-medium">Resolved</p>
              <p className="text-3xl font-bold text-white">
                {resolvedConversations}
              </p>
              <p className="text-purple-400 text-sm flex items-center gap-1">
                <CheckCircle className="w-4 h-4" />
                Resolved
              </p>
            </div>
            <div className="w-12 h-12 bg-purple-400/20 rounded-xl flex items-center justify-center">
              <CheckCircle className="w-6 h-6 text-purple-400" />
            </div>
          </div>
        </div>
      </div>

      {/* Filters and Actions */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div className="flex gap-2">
          <input
            type="text"
            placeholder="Search messages..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="px-4 py-2 rounded-lg bg-white/10 border border-white/20 text-white placeholder-gray-400 focus:outline-none focus:border-blue-400"
          />
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="px-4 py-2 rounded-lg bg-white/10 border border-white/20 text-white focus:outline-none focus:border-green-400"
          >
            <option value="all">All Statuses</option>
            <option value="open">Open</option>
            <option value="in-progress">In Progress</option>
            <option value="resolved">Resolved</option>
          </select>
        </div>
      </div>

      {/* Messages Table */}
      <div className="bg-white/5 rounded-xl border border-white/10 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-white/10">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">
                  User
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">
                  Subject
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">
                  Status
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">
                  Last Message
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">
                  Last Updated
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/10">
              {filteredMessages.map((msg) => (
                <tr key={msg.id} className="hover:bg-white/5">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center gap-3">
                      <img
                        className="h-10 w-10 rounded-full object-cover border-2 border-white/10"
                        src={msg.userAvatar}
                        alt={msg.user}
                      />
                      <span className="text-white font-semibold">
                        {msg.user}
                      </span>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-white font-semibold">
                    {msg.subject}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <select
                      value={msg.status}
                      onChange={(e) =>
                        handleStatusChange(msg.id, e.target.value)
                      }
                      className={`bg-white/10 border border-white/20 rounded px-2 py-1 text-white text-sm ${
                        msg.status === "open"
                          ? "border-green-400/50"
                          : msg.status === "in-progress"
                          ? "border-yellow-400/50"
                          : "border-purple-400/50"
                      }`}
                    >
                      <option value="open">Open</option>
                      <option value="in-progress">In Progress</option>
                      <option value="resolved">Resolved</option>
                    </select>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-gray-300">
                    {msg.lastMessage}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-gray-300">
                    {msg.lastUpdated}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap flex gap-2">
                    <button
                      className="p-2 text-blue-400 hover:text-blue-300"
                      onClick={() => handleOpenMessage(msg)}
                    >
                      <Eye className="w-4 h-4" />
                    </button>
                    <button
                      className="p-2 text-red-400 hover:text-red-300"
                      onClick={() => handleDelete(msg.id)}
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Message Detail/Reply Modal */}
      {showModal && selectedMessage && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-gray-900 rounded-2xl border border-white/10 max-w-lg w-full">
            <div className="p-6 border-b border-white/10 flex items-center justify-between">
              <h3 className="text-xl font-bold text-white flex items-center gap-2">
                <MessageSquare className="w-5 h-5 text-blue-400" />
                Conversation
              </h3>
              <button
                onClick={() => setShowModal(false)}
                className="text-gray-400 hover:text-white transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-6 space-y-4">
              <div className="flex items-center gap-3 mb-4">
                <img
                  src={selectedMessage.userAvatar}
                  alt={selectedMessage.user}
                  className="w-12 h-12 rounded-full object-cover border-2 border-white/10"
                />
                <div>
                  <h4 className="text-white font-semibold">
                    {selectedMessage.user}
                  </h4>
                  <p className="text-gray-400 text-sm">
                    {selectedMessage.subject}
                  </p>
                </div>
              </div>
              <div className="max-h-64 overflow-y-auto space-y-3">
                {selectedMessage.messages.map((m, idx) => (
                  <div
                    key={idx}
                    className={`flex ${
                      m.sender === "admin" ? "justify-end" : "justify-start"
                    }`}
                  >
                    <div
                      className={`max-w-xs px-4 py-2 rounded-2xl ${
                        m.sender === "admin"
                          ? "bg-blue-400 text-black"
                          : "bg-white/10 text-white"
                      }`}
                    >
                      <p className="text-sm">{m.text}</p>
                      <p
                        className={`text-xs mt-1 ${
                          m.sender === "admin"
                            ? "text-blue-900"
                            : "text-gray-400"
                        }`}
                      >
                        {m.time}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
              <div className="flex gap-3 mt-4">
                <input
                  type="text"
                  placeholder="Type your reply..."
                  value={reply}
                  onChange={(e) => setReply(e.target.value)}
                  onKeyPress={(e) => e.key === "Enter" && handleSendReply()}
                  className="flex-1 px-4 py-2 bg-white/10 border border-white/20 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:border-blue-400"
                />
                <button
                  onClick={handleSendReply}
                  disabled={!reply.trim()}
                  className="px-4 py-2 bg-blue-400 text-black rounded-xl hover:bg-blue-500 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <Send className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

const ManageUsers = () => {
  const [users, setUsers] = useState(mockUsers);
  const [searchTerm, setSearchTerm] = useState("");
  const [roleFilter, setRoleFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");
  const [selectedUser, setSelectedUser] = useState(null);
  const [showEditModal, setShowEditModal] = useState(false);
  const [showAddModal, setShowAddModal] = useState(false);
  const [editData, setEditData] = useState({});
  const [addData, setAddData] = useState({
    name: "",
    email: "",
    phone: "",
    location: "",
    role: "user",
    status: "active",
    avatar: "",
  });

  const totalUsers = users.length;
  const activeUsers = users.filter((u) => u.status === "active").length;
  const suspendedUsers = users.filter((u) => u.status === "suspended").length;
  const adminUsers = users.filter((u) => u.role === "admin").length;

  const filteredUsers = users.filter((user) => {
    const matchesSearch =
      user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.email.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesRole = roleFilter === "all" || user.role === roleFilter;
    const matchesStatus =
      statusFilter === "all" || user.status === statusFilter;
    return matchesSearch && matchesRole && matchesStatus;
  });

  const handleStatusChange = (userId, newStatus) => {
    setUsers(
      users.map((user) =>
        user.id === userId ? { ...user, status: newStatus } : user
      )
    );
  };

  const handleRoleChange = (userId, newRole) => {
    setUsers(
      users.map((user) =>
        user.id === userId ? { ...user, role: newRole } : user
      )
    );
  };

  const handleEditUser = (user) => {
    setEditData(user);
    setSelectedUser(user);
    setShowEditModal(true);
  };

  const handleSaveEdit = () => {
    setUsers(
      users.map((user) => (user.id === editData.id ? { ...editData } : user))
    );
    setShowEditModal(false);
    setSelectedUser(null);
  };

  const handleDeleteUser = (userId) => {
    setUsers(users.filter((user) => user.id !== userId));
    setShowEditModal(false);
    setSelectedUser(null);
  };

  const handleAddUser = () => {
    setUsers([
      ...users,
      {
        ...addData,
        id: users.length + 1,
        joinDate: new Date().toISOString().slice(0, 10),
        lastLogin: new Date().toLocaleString(),
        avatar:
          addData.avatar || `https://i.pravatar.cc/150?img=${users.length + 1}`,
      },
    ]);
    setShowAddModal(false);
    setAddData({
      name: "",
      email: "",
      phone: "",
      location: "",
      role: "user",
      status: "active",
      avatar: "",
    });
  };

  const userColumns = [
    {
      key: "name",
      label: "Name",
      render: (value, user) => (
        <div className="flex items-center space-x-3">
          <img
            src={user.avatar}
            alt={user.name}
            className="w-8 h-8 rounded-full"
          />
          <div>
            <div className="font-medium text-white">{user.name}</div>
            <div className="text-sm text-gray-400">{user.email}</div>
          </div>
        </div>
      ),
    },
    {
      key: "role",
      label: "Role",
      render: (value) => (
        <span
          className={`px-2 py-1 rounded-full text-xs font-medium ${
            value === "admin"
              ? "bg-purple-500/20 text-purple-400"
              : "bg-blue-500/20 text-blue-400"
          }`}
        >
          {value}
        </span>
      ),
    },
    {
      key: "status",
      label: "Status",
      render: (value) => (
        <span
          className={`px-2 py-1 rounded-full text-xs font-medium ${
            value === "active"
              ? "bg-emerald-500/20 text-emerald-400"
              : "bg-red-500/20 text-red-400"
          }`}
        >
          {value}
        </span>
      ),
    },
    { key: "location", label: "Location" },
    { key: "joinDate", label: "Join Date" },
    { key: "lastLogin", label: "Last Login" },
  ];

  const filters = [
    {
      key: "role",
      value: roleFilter,
      options: [
        { value: "all", label: "All Roles" },
        { value: "user", label: "User" },
        { value: "admin", label: "Admin" },
      ],
    },
    {
      key: "status",
      value: statusFilter,
      options: [
        { value: "all", label: "All Status" },
        { value: "active", label: "Active" },
        { value: "suspended", label: "Suspended" },
      ],
    },
  ];

  return (
    <div className="space-y-8">
      {/* Stats Cards */}
      <ResponsiveGrid cols={{ sm: 2, md: 4 }} gap={6}>
        <StatCard
          title="Total Users"
          value={totalUsers}
          subtitle="Registered"
          icon={Users}
          color="emerald"
        />
        <StatCard
          title="Active Users"
          value={activeUsers}
          subtitle="Active"
          icon={UserCheck}
          color="blue"
        />
        <StatCard
          title="Admins"
          value={adminUsers}
          subtitle="Admins"
          icon={Shield}
          color="purple"
        />
        <StatCard
          title="Suspended"
          value={suspendedUsers}
          subtitle="Suspended"
          icon={UserX}
          color="red"
        />
      </ResponsiveGrid>

      {/* Filters and Actions */}
      <FilterBar
        searchTerm={searchTerm}
        onSearchChange={setSearchTerm}
        filters={filters}
        onFilterChange={(key, value) => {
          if (key === "role") setRoleFilter(value);
          if (key === "status") setStatusFilter(value);
        }}
        showAddButton={true}
        onAddClick={() => setShowAddModal(true)}
        addButtonText="Add User"
      />

      {/* Users Table */}
      <DataTable
        data={filteredUsers}
        columns={userColumns}
        onEdit={handleEditUser}
        onDelete={handleDeleteUser}
        actions={["edit", "delete"]}
      />

      {/* Edit User Modal */}
      <Modal
        isOpen={showEditModal}
        onClose={() => setShowEditModal(false)}
        title="Edit User"
        size="md"
      >
        <div className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-400 mb-2">
                Name
              </label>
              <input
                type="text"
                value={editData.name || ""}
                onChange={(e) =>
                  setEditData({ ...editData, name: e.target.value })
                }
                className="w-full px-3 py-2 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none focus:border-emerald-400"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-400 mb-2">
                Email
              </label>
              <input
                type="email"
                value={editData.email || ""}
                onChange={(e) =>
                  setEditData({ ...editData, email: e.target.value })
                }
                className="w-full px-3 py-2 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none focus:border-emerald-400"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-400 mb-2">
                Role
              </label>
              <select
                value={editData.role || "user"}
                onChange={(e) =>
                  setEditData({ ...editData, role: e.target.value })
                }
                className="w-full px-3 py-2 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none focus:border-emerald-400"
              >
                <option value="user">User</option>
                <option value="admin">Admin</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-400 mb-2">
                Status
              </label>
              <select
                value={editData.status || "active"}
                onChange={(e) =>
                  setEditData({ ...editData, status: e.target.value })
                }
                className="w-full px-3 py-2 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none focus:border-emerald-400"
              >
                <option value="active">Active</option>
                <option value="suspended">Suspended</option>
              </select>
            </div>
          </div>
          <div className="flex justify-end gap-3 pt-4">
            <button
              onClick={() => setShowEditModal(false)}
              className="px-4 py-2 text-gray-400 hover:text-white hover:bg-white/10 rounded-lg transition-colors"
            >
              Cancel
            </button>
            <button
              onClick={handleSaveEdit}
              className="px-4 py-2 bg-emerald-500 hover:bg-emerald-600 text-white rounded-lg transition-colors"
            >
              Save Changes
            </button>
          </div>
        </div>
      </Modal>

      {/* Add User Modal */}
      <Modal
        isOpen={showAddModal}
        onClose={() => setShowAddModal(false)}
        title="Add New User"
        size="md"
      >
        <div className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-400 mb-2">
                Name
              </label>
              <input
                type="text"
                value={addData.name}
                onChange={(e) =>
                  setAddData({ ...addData, name: e.target.value })
                }
                className="w-full px-3 py-2 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none focus:border-emerald-400"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-400 mb-2">
                Email
              </label>
              <input
                type="email"
                value={addData.email}
                onChange={(e) =>
                  setAddData({ ...addData, email: e.target.value })
                }
                className="w-full px-3 py-2 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none focus:border-emerald-400"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-400 mb-2">
                Phone
              </label>
              <input
                type="tel"
                value={addData.phone}
                onChange={(e) =>
                  setAddData({ ...addData, phone: e.target.value })
                }
                className="w-full px-3 py-2 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none focus:border-emerald-400"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-400 mb-2">
                Location
              </label>
              <input
                type="text"
                value={addData.location}
                onChange={(e) =>
                  setAddData({ ...addData, location: e.target.value })
                }
                className="w-full px-3 py-2 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none focus:border-emerald-400"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-400 mb-2">
                Role
              </label>
              <select
                value={addData.role}
                onChange={(e) =>
                  setAddData({ ...addData, role: e.target.value })
                }
                className="w-full px-3 py-2 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none focus:border-emerald-400"
              >
                <option value="user">User</option>
                <option value="admin">Admin</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-400 mb-2">
                Status
              </label>
              <select
                value={addData.status}
                onChange={(e) =>
                  setAddData({ ...addData, status: e.target.value })
                }
                className="w-full px-3 py-2 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none focus:border-emerald-400"
              >
                <option value="active">Active</option>
                <option value="suspended">Suspended</option>
              </select>
            </div>
          </div>
          <div className="flex justify-end gap-3 pt-4">
            <button
              onClick={() => setShowAddModal(false)}
              className="px-4 py-2 text-gray-400 hover:text-white hover:bg-white/10 rounded-lg transition-colors"
            >
              Cancel
            </button>
            <button
              onClick={handleAddUser}
              className="px-4 py-2 bg-emerald-500 hover:bg-emerald-600 text-white rounded-lg transition-colors"
            >
              Add User
            </button>
          </div>
        </div>
      </Modal>
    </div>
  );
};

const ManageBookings = () => {
  const [bookings, setBookings] = useState(mockBookings);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [selectedBooking, setSelectedBooking] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [editData, setEditData] = useState({});

  const totalBookings = bookings.length;
  const activeBookings = bookings.filter(
    (b) => b.status === "confirmed"
  ).length;
  const pendingBookings = bookings.filter((b) => b.status === "pending").length;
  const completedBookings = bookings.filter(
    (b) => b.status === "completed"
  ).length;
  const cancelledBookings = bookings.filter(
    (b) => b.status === "cancelled"
  ).length;
  const totalRevenue = bookings.reduce((sum, b) => sum + b.amount, 0);

  const filteredBookings = bookings.filter((booking) => {
    const matchesSearch =
      booking.user.toLowerCase().includes(searchTerm.toLowerCase()) ||
      booking.item.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus =
      statusFilter === "all" || booking.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const handleStatusChange = (bookingId, newStatus) => {
    setBookings(
      bookings.map((booking) =>
        booking.id === bookingId ? { ...booking, status: newStatus } : booking
      )
    );
  };

  const handleEditBooking = (booking) => {
    setEditData(booking);
    setSelectedBooking(booking);
    setShowModal(true);
  };

  const handleSaveEdit = () => {
    setBookings(
      bookings.map((booking) =>
        booking.id === editData.id ? { ...editData } : booking
      )
    );
    setShowModal(false);
    setSelectedBooking(null);
  };

  const handleDeleteBooking = (bookingId) => {
    setBookings(bookings.filter((booking) => booking.id !== bookingId));
    setShowModal(false);
    setSelectedBooking(null);
  };

  return (
    <div className="space-y-8">
      {/* Stats Cards */}
      <ResponsiveGrid cols={{ sm: 2, md: 3, lg: 5 }} gap={6}>
        <StatCard
          title="Total Bookings"
          value={totalBookings}
          subtitle="All"
          icon={Calendar}
          color="emerald"
        />
        <StatCard
          title="Active"
          value={activeBookings}
          subtitle="Confirmed"
          icon={Check}
          color="blue"
        />
        <StatCard
          title="Pending"
          value={pendingBookings}
          subtitle="Pending"
          icon={Clock}
          color="yellow"
        />
        <StatCard
          title="Completed"
          value={completedBookings}
          subtitle="Completed"
          icon={CheckCircle}
          color="indigo"
        />
        <StatCard
          title="Cancelled"
          value={cancelledBookings}
          subtitle="Cancelled"
          icon={X}
          color="red"
        />
      </ResponsiveGrid>

      {/* Revenue Card */}
      <div className="bg-gradient-to-br from-emerald-400/20 to-emerald-600/20 rounded-2xl border border-emerald-400/30 p-6">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-emerald-400 text-sm font-medium">
              Total Revenue
            </p>
            <p className="text-3xl font-bold text-white">
              ${totalRevenue.toLocaleString()}
            </p>
            <p className="text-emerald-400 text-sm flex items-center gap-1">
              <DollarSign className="w-4 h-4" />
              From all bookings
            </p>
          </div>
          <div className="w-12 h-12 bg-emerald-400/20 rounded-xl flex items-center justify-center">
            <DollarSign className="w-6 h-6 text-emerald-400" />
          </div>
        </div>
      </div>

      {/* Filters */}
      <FilterBar
        searchTerm={searchTerm}
        onSearchChange={setSearchTerm}
        filters={[
          {
            key: "status",
            value: statusFilter,
            options: [
              { value: "all", label: "All Status" },
              { value: "confirmed", label: "Confirmed" },
              { value: "pending", label: "Pending" },
              { value: "completed", label: "Completed" },
              { value: "cancelled", label: "Cancelled" },
            ],
          },
        ]}
        onFilterChange={(key, value) => {
          if (key === "status") setStatusFilter(value);
        }}
      />

      {/* Bookings Table */}
      <DataTable
        data={filteredBookings}
        columns={[
          { key: "user", label: "User" },
          { key: "item", label: "Item" },
          { key: "startDate", label: "Start Date" },
          { key: "endDate", label: "End Date" },
          { key: "amount", label: "Amount", render: (value) => `$${value}` },
          {
            key: "status",
            label: "Status",
            render: (value) => (
              <span
                className={`px-2 py-1 rounded-full text-xs font-medium ${
                  value === "confirmed"
                    ? "bg-emerald-500/20 text-emerald-400"
                    : value === "pending"
                    ? "bg-yellow-500/20 text-yellow-400"
                    : value === "completed"
                    ? "bg-blue-500/20 text-blue-400"
                    : "bg-red-500/20 text-red-400"
                }`}
              >
                {value}
              </span>
            ),
          },
        ]}
        onEdit={handleEditBooking}
        onDelete={handleDeleteBooking}
        actions={["edit", "delete"]}
      />

      {/* Edit Booking Modal */}
      <Modal
        isOpen={showModal}
        onClose={() => setShowModal(false)}
        title="Edit Booking"
        size="md"
      >
        <div className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-400 mb-2">
                User
              </label>
              <input
                type="text"
                value={editData.user || ""}
                onChange={(e) =>
                  setEditData({ ...editData, user: e.target.value })
                }
                className="w-full px-3 py-2 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none focus:border-emerald-400"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-400 mb-2">
                Item
              </label>
              <input
                type="text"
                value={editData.item || ""}
                onChange={(e) =>
                  setEditData({ ...editData, item: e.target.value })
                }
                className="w-full px-3 py-2 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none focus:border-emerald-400"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-400 mb-2">
                Start Date
              </label>
              <input
                type="date"
                value={editData.startDate || ""}
                onChange={(e) =>
                  setEditData({ ...editData, startDate: e.target.value })
                }
                className="w-full px-3 py-2 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none focus:border-emerald-400"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-400 mb-2">
                End Date
              </label>
              <input
                type="date"
                value={editData.endDate || ""}
                onChange={(e) =>
                  setEditData({ ...editData, endDate: e.target.value })
                }
                className="w-full px-3 py-2 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none focus:border-emerald-400"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-400 mb-2">
                Amount
              </label>
              <input
                type="number"
                value={editData.amount || ""}
                onChange={(e) =>
                  setEditData({
                    ...editData,
                    amount: parseFloat(e.target.value),
                  })
                }
                className="w-full px-3 py-2 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none focus:border-emerald-400"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-400 mb-2">
                Status
              </label>
              <select
                value={editData.status || "pending"}
                onChange={(e) =>
                  setEditData({ ...editData, status: e.target.value })
                }
                className="w-full px-3 py-2 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none focus:border-emerald-400"
              >
                <option value="pending">Pending</option>
                <option value="confirmed">Confirmed</option>
                <option value="completed">Completed</option>
                <option value="cancelled">Cancelled</option>
              </select>
            </div>
          </div>
          <div className="flex justify-end gap-3 pt-4">
            <button
              onClick={() => setShowModal(false)}
              className="px-4 py-2 text-gray-400 hover:text-white hover:bg-white/10 rounded-lg transition-colors"
            >
              Cancel
            </button>
            <button
              onClick={handleSaveEdit}
              className="px-4 py-2 bg-emerald-500 hover:bg-emerald-600 text-white rounded-lg transition-colors"
            >
              Save Changes
            </button>
          </div>
        </div>
      </Modal>
    </div>
  );
};

const ManageItems = () => {
  const [items, setItems] = useState(mockItems);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [inventoryFilter, setInventoryFilter] = useState("all");
  const [qualityFilter, setQualityFilter] = useState("all");
  const [selectedItem, setSelectedItem] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [editData, setEditData] = useState({});
  const [viewMode, setViewMode] = useState("items"); // items, inventory, quality, verification

  const totalItems = items.length;
  const activeItems = items.filter((i) => i.status === "active").length;
  const pendingItems = items.filter((i) => i.status === "pending").length;
  const suspendedItems = items.filter((i) => i.status === "suspended").length;
  const topCategories = Array.from(new Set(items.map((i) => i.category)));

  // Enhanced statistics for expanded responsibilities
  const inventoryStats = {
    totalInventory: totalItems,
    lowStock: items.filter((i) => i.inventoryCount < 5).length,
    outOfStock: items.filter((i) => i.inventoryCount === 0).length,
    highDemand: items.filter((i) => i.rentalCount > 20).length,
  };

  const qualityStats = {
    verified: items.filter((i) => i.qualityVerified).length,
    pendingVerification: items.filter(
      (i) => !i.qualityVerified && i.status === "active"
    ).length,
    flagged: items.filter((i) => i.qualityFlagged).length,
    recalled: items.filter((i) => i.status === "recalled").length,
  };

  const filteredItems = items.filter((item) => {
    const matchesSearch =
      item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.owner.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus =
      statusFilter === "all" || item.status === statusFilter;
    const matchesCategory =
      categoryFilter === "all" || item.category === categoryFilter;
    const matchesInventory =
      inventoryFilter === "all" ||
      (inventoryFilter === "in-stock" && (item.inventoryCount || 0) >= 5) ||
      (inventoryFilter === "low-stock" &&
        (item.inventoryCount || 0) < 5 &&
        (item.inventoryCount || 0) > 0) ||
      (inventoryFilter === "out-of-stock" && (item.inventoryCount || 0) === 0);
    const matchesQuality =
      qualityFilter === "all" ||
      (qualityFilter === "verified" && item.qualityVerified) ||
      (qualityFilter === "pending" &&
        !item.qualityVerified &&
        !item.qualityFlagged) ||
      (qualityFilter === "flagged" && item.qualityFlagged);

    return (
      matchesSearch &&
      matchesStatus &&
      matchesCategory &&
      matchesInventory &&
      matchesQuality
    );
  });

  const handleStatusChange = (itemId, newStatus) => {
    setItems(
      items.map((item) =>
        item.id === itemId ? { ...item, status: newStatus } : item
      )
    );
  };

  const handleEditItem = (item) => {
    setEditData(item);
    setSelectedItem(item);
    setShowModal(true);
  };

  const handleSaveEdit = () => {
    setItems(
      items.map((item) => (item.id === editData.id ? { ...editData } : item))
    );
    setShowModal(false);
    setSelectedItem(null);
  };

  const handleDeleteItem = (itemId) => {
    setItems(items.filter((item) => item.id !== itemId));
    setShowModal(false);
    setSelectedItem(null);
  };

  const handleQualityVerification = (itemId, verified) => {
    setItems(
      items.map((item) =>
        item.id === itemId ? { ...item, qualityVerified: verified } : item
      )
    );
  };

  const handleInventoryUpdate = (itemId, count) => {
    setItems(
      items.map((item) =>
        item.id === itemId ? { ...item, inventoryCount: count } : item
      )
    );
  };

  const renderViewModeContent = () => {
    switch (viewMode) {
      case "inventory":
        return (
          <div className="space-y-6">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              <div className="bg-gradient-to-br from-blue-400/20 to-blue-600/20 rounded-2xl border border-blue-400/30 p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-blue-400 text-sm font-medium">
                      Total Inventory
                    </p>
                    <p className="text-3xl font-bold text-white">
                      {inventoryStats.totalInventory}
                    </p>
                  </div>
                  <div className="w-12 h-12 bg-blue-400/20 rounded-xl flex items-center justify-center">
                    <Package className="w-6 h-6 text-blue-400" />
                  </div>
                </div>
              </div>
              <div className="bg-gradient-to-br from-yellow-400/20 to-yellow-600/20 rounded-2xl border border-yellow-400/30 p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-yellow-400 text-sm font-medium">
                      Low Stock
                    </p>
                    <p className="text-3xl font-bold text-white">
                      {inventoryStats.lowStock}
                    </p>
                  </div>
                  <div className="w-12 h-12 bg-yellow-400/20 rounded-xl flex items-center justify-center">
                    <AlertTriangle className="w-6 h-6 text-yellow-400" />
                  </div>
                </div>
              </div>
              <div className="bg-gradient-to-br from-red-400/20 to-red-600/20 rounded-2xl border border-red-400/30 p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-red-400 text-sm font-medium">
                      Out of Stock
                    </p>
                    <p className="text-3xl font-bold text-white">
                      {inventoryStats.outOfStock}
                    </p>
                  </div>
                  <div className="w-12 h-12 bg-red-400/20 rounded-xl flex items-center justify-center">
                    <X className="w-6 h-6 text-red-400" />
                  </div>
                </div>
              </div>
              <div className="bg-gradient-to-br from-emerald-400/20 to-emerald-600/20 rounded-2xl border border-emerald-400/30 p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-emerald-400 text-sm font-medium">
                      High Demand
                    </p>
                    <p className="text-3xl font-bold text-white">
                      {inventoryStats.highDemand}
                    </p>
                  </div>
                  <div className="w-12 h-12 bg-emerald-400/20 rounded-xl flex items-center justify-center">
                    <TrendingUp className="w-6 h-6 text-emerald-400" />
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white/5 rounded-xl border border-white/10 p-6">
              <h3 className="text-xl font-bold text-white mb-4">
                Inventory Management
              </h3>
              <div className="space-y-4">
                {items.map((item) => (
                  <div
                    key={item.id}
                    className="flex items-center justify-between p-4 bg-white/5 rounded-lg"
                  >
                    <div className="flex items-center gap-4">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-12 h-12 rounded-lg object-cover"
                      />
                      <div>
                        <h4 className="text-white font-semibold">
                          {item.name}
                        </h4>
                        <p className="text-gray-400 text-sm">{item.category}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <span className="text-gray-300">
                        Stock: {item.inventoryCount || 0}
                      </span>
                      <input
                        type="number"
                        min="0"
                        value={item.inventoryCount || 0}
                        onChange={(e) =>
                          handleInventoryUpdate(
                            item.id,
                            parseInt(e.target.value) || 0
                          )
                        }
                        className="w-20 px-3 py-1 bg-white/10 border border-white/20 rounded text-white text-center"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        );

      case "quality":
        return (
          <div className="space-y-6">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              <div className="bg-gradient-to-br from-emerald-400/20 to-emerald-600/20 rounded-2xl border border-emerald-400/30 p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-emerald-400 text-sm font-medium">
                      Quality Verified
                    </p>
                    <p className="text-3xl font-bold text-white">
                      {qualityStats.verified}
                    </p>
                  </div>
                  <div className="w-12 h-12 bg-emerald-400/20 rounded-xl flex items-center justify-center">
                    <CheckCircle className="w-6 h-6 text-emerald-400" />
                  </div>
                </div>
              </div>
              <div className="bg-gradient-to-br from-yellow-400/20 to-yellow-600/20 rounded-2xl border border-yellow-400/30 p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-yellow-400 text-sm font-medium">
                      Pending Verification
                    </p>
                    <p className="text-3xl font-bold text-white">
                      {qualityStats.pendingVerification}
                    </p>
                  </div>
                  <div className="w-12 h-12 bg-yellow-400/20 rounded-xl flex items-center justify-center">
                    <Clock className="w-6 h-6 text-yellow-400" />
                  </div>
                </div>
              </div>
              <div className="bg-gradient-to-br from-orange-400/20 to-orange-600/20 rounded-2xl border border-orange-400/30 p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-orange-400 text-sm font-medium">
                      Quality Flagged
                    </p>
                    <p className="text-3xl font-bold text-white">
                      {qualityStats.flagged}
                    </p>
                  </div>
                  <div className="w-12 h-12 bg-orange-400/20 rounded-xl flex items-center justify-center">
                    <AlertTriangle className="w-6 h-6 text-orange-400" />
                  </div>
                </div>
              </div>
              <div className="bg-gradient-to-br from-red-400/20 to-red-600/20 rounded-2xl border border-red-400/30 p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-red-400 text-sm font-medium">
                      Recalled Items
                    </p>
                    <p className="text-3xl font-bold text-white">
                      {qualityStats.recalled}
                    </p>
                  </div>
                  <div className="w-12 h-12 bg-red-400/20 rounded-xl flex items-center justify-center">
                    <X className="w-6 h-6 text-red-400" />
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white/5 rounded-xl border border-white/10 p-6">
              <h3 className="text-xl font-bold text-white mb-4">
                Quality Control
              </h3>
              <div className="space-y-4">
                {items.map((item) => (
                  <div
                    key={item.id}
                    className="flex items-center justify-between p-4 bg-white/5 rounded-lg"
                  >
                    <div className="flex items-center gap-4">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-12 h-12 rounded-lg object-cover"
                      />
                      <div>
                        <h4 className="text-white font-semibold">
                          {item.name}
                        </h4>
                        <p className="text-gray-400 text-sm">{item.category}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-medium ${
                          item.qualityVerified
                            ? "bg-emerald-400/20 text-emerald-400"
                            : "bg-yellow-400/20 text-yellow-400"
                        }`}
                      >
                        {item.qualityVerified ? "Verified" : "Pending"}
                      </span>
                      <button
                        onClick={() =>
                          handleQualityVerification(
                            item.id,
                            !item.qualityVerified
                          )
                        }
                        className={`px-4 py-2 rounded-lg text-sm font-medium ${
                          item.qualityVerified
                            ? "bg-red-400/20 text-red-400 hover:bg-red-400/30"
                            : "bg-emerald-400/20 text-emerald-400 hover:bg-emerald-400/30"
                        }`}
                      >
                        {item.qualityVerified ? "Unverify" : "Verify"}
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        );

      case "verification":
        return (
          <div className="space-y-6">
            <div className="bg-white/5 rounded-xl border border-white/10 p-6">
              <h3 className="text-xl font-bold text-white mb-4">
                Item Verification & Compliance
              </h3>
              <div className="space-y-4">
                {items.map((item) => (
                  <div key={item.id} className="p-4 bg-white/5 rounded-lg">
                    <div className="flex items-start justify-between">
                      <div className="flex items-start gap-4">
                        <img
                          src={item.image}
                          alt={item.name}
                          className="w-16 h-16 rounded-lg object-cover"
                        />
                        <div className="space-y-2">
                          <h4 className="text-white font-semibold">
                            {item.name}
                          </h4>
                          <p className="text-gray-400 text-sm">
                            {item.category}
                          </p>
                          <p className="text-gray-400 text-sm">
                            Owner: {item.owner}
                          </p>
                          <div className="flex gap-2">
                            <span
                              className={`px-2 py-1 rounded text-xs font-medium ${
                                item.qualityVerified
                                  ? "bg-emerald-400/20 text-emerald-400"
                                  : "bg-yellow-400/20 text-yellow-400"
                              }`}
                            >
                              Quality:{" "}
                              {item.qualityVerified ? "Verified" : "Pending"}
                            </span>
                            <span
                              className={`px-2 py-1 rounded text-xs font-medium ${
                                item.status === "active"
                                  ? "bg-emerald-400/20 text-emerald-400"
                                  : item.status === "pending"
                                  ? "bg-yellow-400/20 text-yellow-400"
                                  : "bg-red-400/20 text-red-400"
                              }`}
                            >
                              Status: {item.status}
                            </span>
                          </div>
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <button
                          onClick={() => handleEditItem(item)}
                          className="p-2 text-blue-400 hover:text-blue-300 hover:bg-white/10 rounded-lg transition-colors"
                          title="Review Details"
                        >
                          <Eye className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() =>
                            handleQualityVerification(
                              item.id,
                              !item.qualityVerified
                            )
                          }
                          className={`p-2 rounded-lg transition-colors ${
                            item.qualityVerified
                              ? "text-red-400 hover:text-red-300 hover:bg-red-400/10"
                              : "text-emerald-400 hover:text-emerald-300 hover:bg-emerald-400/10"
                          }`}
                          title={
                            item.qualityVerified
                              ? "Unverify Quality"
                              : "Verify Quality"
                          }
                        >
                          {item.qualityVerified ? (
                            <X className="w-4 h-4" />
                          ) : (
                            <Check className="w-4 h-4" />
                          )}
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        );

      default:
        return (
          <div className="space-y-8">
            {/* Stats Cards */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              <div className="bg-gradient-to-br from-emerald-400/20 to-emerald-600/20 rounded-2xl border border-emerald-400/30 p-6 hover:scale-105 transition-all duration-300">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-emerald-400 text-sm font-medium">
                      Total Items
                    </p>
                    <p className="text-3xl font-bold text-white">
                      {totalItems}
                    </p>
                    <p className="text-emerald-400 text-sm flex items-center gap-1">
                      <Package className="w-4 h-4" />
                      Listed
                    </p>
                  </div>
                  <div className="w-12 h-12 bg-emerald-400/20 rounded-xl flex items-center justify-center">
                    <Package className="w-6 h-6 text-emerald-400" />
                  </div>
                </div>
              </div>
              <div className="bg-gradient-to-br from-blue-400/20 to-blue-600/20 rounded-2xl border border-blue-400/30 p-6 hover:scale-105 transition-all duration-300">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-blue-400 text-sm font-medium">Active</p>
                    <p className="text-3xl font-bold text-white">
                      {activeItems}
                    </p>
                    <p className="text-blue-400 text-sm flex items-center gap-1">
                      <Check className="w-4 h-4" />
                      Active
                    </p>
                  </div>
                  <div className="w-12 h-12 bg-blue-400/20 rounded-xl flex items-center justify-center">
                    <Check className="w-6 h-6 text-blue-400" />
                  </div>
                </div>
              </div>
              <div className="bg-gradient-to-br from-yellow-400/20 to-yellow-600/20 rounded-2xl border border-yellow-400/30 p-6 hover:scale-105 transition-all duration-300">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-yellow-400 text-sm font-medium">
                      Pending
                    </p>
                    <p className="text-3xl font-bold text-white">
                      {pendingItems}
                    </p>
                    <p className="text-yellow-400 text-sm flex items-center gap-1">
                      <Clock className="w-4 h-4" />
                      Pending
                    </p>
                  </div>
                  <div className="w-12 h-12 bg-yellow-400/20 rounded-xl flex items-center justify-center">
                    <Clock className="w-6 h-6 text-yellow-400" />
                  </div>
                </div>
              </div>
              <div className="bg-gradient-to-br from-red-400/20 to-red-600/20 rounded-2xl border border-red-400/30 p-6 hover:scale-105 transition-all duration-300">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-red-400 text-sm font-medium">
                      Suspended
                    </p>
                    <p className="text-3xl font-bold text-white">
                      {suspendedItems}
                    </p>
                    <p className="text-red-400 text-sm flex items-center gap-1">
                      <X className="w-4 h-4" />
                      Suspended
                    </p>
                  </div>
                  <div className="w-12 h-12 bg-red-400/20 rounded-xl flex items-center justify-center">
                    <X className="w-6 h-6 text-red-400" />
                  </div>
                </div>
              </div>
            </div>

            {/* Filters and Actions */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
              <div className="flex flex-wrap gap-2">
                <input
                  type="text"
                  placeholder="Search items..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="px-4 py-2 rounded-lg bg-white/10 border border-white/20 text-white placeholder-gray-400 focus:outline-none focus:border-emerald-400"
                />
                <select
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                  className="px-4 py-2 rounded-lg bg-white/10 border border-white/20 text-white focus:outline-none focus:border-blue-400"
                >
                  <option value="all">All Statuses</option>
                  <option value="active">Active</option>
                  <option value="pending">Pending</option>
                  <option value="suspended">Suspended</option>
                </select>
                <select
                  value={categoryFilter}
                  onChange={(e) => setCategoryFilter(e.target.value)}
                  className="px-4 py-2 rounded-lg bg-white/10 border border-white/20 text-white focus:outline-none focus:border-purple-400"
                >
                  <option value="all">All Categories</option>
                  {topCategories.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
                <select
                  value={inventoryFilter}
                  onChange={(e) => setInventoryFilter(e.target.value)}
                  className="px-4 py-2 rounded-lg bg-white/10 border border-white/20 text-white focus:outline-none focus:border-yellow-400"
                >
                  <option value="all">All Inventory</option>
                  <option value="in-stock">In Stock</option>
                  <option value="low-stock">Low Stock</option>
                  <option value="out-of-stock">Out of Stock</option>
                </select>
                <select
                  value={qualityFilter}
                  onChange={(e) => setQualityFilter(e.target.value)}
                  className="px-4 py-2 rounded-lg bg-white/10 border border-white/20 text-white focus:outline-none focus:border-emerald-400"
                >
                  <option value="all">All Quality</option>
                  <option value="verified">Verified</option>
                  <option value="pending">Pending</option>
                  <option value="flagged">Flagged</option>
                </select>
              </div>
              <div className="flex gap-2">
                <button
                  onClick={() => {
                    setSearchTerm("");
                    setStatusFilter("all");
                    setCategoryFilter("all");
                    setInventoryFilter("all");
                    setQualityFilter("all");
                  }}
                  className="px-4 py-2 rounded-lg bg-gray-600 text-white hover:bg-gray-700 transition-colors text-sm"
                >
                  Clear Filters
                </button>
                <button
                  onClick={() => {
                    const exportData = filteredItems.map((item) => ({
                      ID: item.id,
                      Name: item.name,
                      Owner: item.owner,
                      Category: item.category,
                      Price: item.price,
                      Inventory: item.inventoryCount || 0,
                      Quality: item.qualityVerified
                        ? "Verified"
                        : item.qualityFlagged
                        ? "Flagged"
                        : "Pending",
                      Rentals: item.rentalCount || 0,
                      Status: item.status,
                      Location: item.location,
                    }));
                    const csv = [
                      Object.keys(exportData[0]).join(","),
                      ...exportData.map((row) => Object.values(row).join(",")),
                    ].join("\n");
                    const blob = new Blob([csv], { type: "text/csv" });
                    const url = window.URL.createObjectURL(blob);
                    const a = document.createElement("a");
                    a.href = url;
                    a.download = "items-export.csv";
                    a.click();
                    window.URL.revokeObjectURL(url);
                  }}
                  className="px-4 py-2 rounded-lg bg-emerald-600 text-white hover:bg-emerald-700 transition-colors text-sm"
                >
                  Export CSV
                </button>
              </div>
            </div>

            {/* Results Summary */}
            <div className="bg-white/5 rounded-xl border border-white/10 p-4">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-6">
                  <div className="text-center">
                    <p className="text-2xl font-bold text-white">
                      {filteredItems.length}
                    </p>
                    <p className="text-gray-400 text-sm">Items Found</p>
                  </div>
                  <div className="text-center">
                    <p className="text-lg font-semibold text-emerald-400">
                      $
                      {filteredItems
                        .reduce((sum, item) => sum + (item.price || 0), 0)
                        .toLocaleString()}
                    </p>
                    <p className="text-gray-400 text-xs">Total Value</p>
                  </div>
                  <div className="text-center">
                    <p className="text-lg font-semibold text-blue-400">
                      {filteredItems.reduce(
                        (sum, item) => sum + (item.inventoryCount || 0),
                        0
                      )}
                    </p>
                    <p className="text-gray-400 text-xs">Total Inventory</p>
                  </div>
                  <div className="text-center">
                    <p className="text-lg font-semibold text-purple-400">
                      {
                        filteredItems.filter((item) => item.qualityVerified)
                          .length
                      }
                    </p>
                    <p className="text-gray-400 text-xs">Quality Verified</p>
                  </div>
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-400">
                  <span>
                    Showing {filteredItems.length} of {items.length} items
                  </span>
                  {Object.values({
                    statusFilter,
                    categoryFilter,
                    inventoryFilter,
                    qualityFilter,
                  }).some((f) => f !== "all") && (
                    <span className="text-emerald-400">• Filters Applied</span>
                  )}
                </div>
              </div>
            </div>

            {/* Quick Actions Bar */}
            <div className="bg-white/5 rounded-xl border border-white/10 p-4">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                  <h3 className="text-lg font-semibold text-white">
                    Quick Actions
                  </h3>
                  <button
                    onClick={() => {
                      const lowStockItems = items.filter(
                        (item) => (item.inventoryCount || 0) < 5
                      );
                      if (lowStockItems.length > 0) {
                        alert(
                          `Found ${
                            lowStockItems.length
                          } items with low stock. Consider restocking: ${lowStockItems
                            .map((item) => item.name)
                            .join(", ")}`
                        );
                      } else {
                        alert("All items have sufficient stock!");
                      }
                    }}
                    className="px-3 py-2 bg-yellow-600 text-white rounded-lg hover:bg-yellow-700 transition-colors text-sm"
                  >
                    Check Low Stock
                  </button>
                  <button
                    onClick={() => {
                      const unverifiedItems = items.filter(
                        (item) => !item.qualityVerified
                      );
                      if (unverifiedItems.length > 0) {
                        alert(
                          `Found ${unverifiedItems.length} items pending quality verification.`
                        );
                      } else {
                        alert("All items are quality verified!");
                      }
                    }}
                    className="px-3 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors text-sm"
                  >
                    Check Quality Status
                  </button>
                  <button
                    onClick={() => {
                      const highDemandItems = items.filter(
                        (item) => (item.rentalCount || 0) > 20
                      );
                      if (highDemandItems.length > 0) {
                        alert(
                          `Found ${
                            highDemandItems.length
                          } high-demand items: ${highDemandItems
                            .map((item) => item.name)
                            .join(", ")}`
                        );
                      } else {
                        alert("No high-demand items found.");
                      }
                    }}
                    className="px-3 py-2 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 transition-colors text-sm"
                  >
                    Check High Demand
                  </button>
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-400">
                  <span className="flex items-center gap-1">
                    <Package className="w-4 h-4" />
                    {items.length} Total Items
                  </span>
                  <span className="flex items-center gap-1">
                    <Database className="w-4 h-4" />
                    {items.reduce(
                      (sum, item) => sum + (item.inventoryCount || 0),
                      0
                    )}{" "}
                    Total Inventory
                  </span>
                </div>
              </div>
            </div>

            {/* Items Table */}
            <div className="bg-white/5 rounded-xl border border-white/10 overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full min-w-[1200px]">
                  <thead className="bg-white/10">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">
                        Item
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">
                        Owner
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">
                        Category
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">
                        Price
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">
                        Inventory
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">
                        Quality
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">
                        Rentals
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">
                        Status
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">
                        Location
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">
                        Last Updated
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">
                        Actions
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/10">
                    {filteredItems.map((item) => (
                      <tr key={item.id} className="hover:bg-white/5">
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="flex items-center gap-3">
                            <img
                              className="h-10 w-10 rounded-xl object-cover border-2 border-white/10"
                              src={item.image}
                              alt={item.name}
                            />
                            <div>
                              <span className="text-white font-semibold block">
                                {item.name}
                              </span>
                              <span className="text-gray-400 text-xs">
                                ID: {item.id}
                              </span>
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="flex items-center gap-3">
                            <img
                              className="h-10 w-10 rounded-full object-cover border-2 border-white/10"
                              src={item.ownerAvatar}
                              alt={item.owner}
                            />
                            <span className="text-white font-semibold">
                              {item.owner}
                            </span>
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-purple-400/20 text-purple-400">
                            {item.category}
                          </span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-emerald-400 font-bold">
                          ${item.price}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="flex items-center gap-2">
                            <span
                              className={`px-2 py-1 rounded text-xs font-medium ${
                                (item.inventoryCount || 0) === 0
                                  ? "bg-red-400/20 text-red-400"
                                  : (item.inventoryCount || 0) < 5
                                  ? "bg-yellow-400/20 text-yellow-400"
                                  : "bg-emerald-400/20 text-emerald-400"
                              }`}
                            >
                              {item.inventoryCount || 0}
                            </span>
                            <button
                              onClick={() => {
                                const newCount = prompt(
                                  `Update inventory count for ${item.name}:`,
                                  item.inventoryCount || 0
                                );
                                if (newCount !== null && !isNaN(newCount)) {
                                  handleInventoryUpdate(
                                    item.id,
                                    parseInt(newCount)
                                  );
                                }
                              }}
                              className="p-1 text-blue-400 hover:text-blue-300 hover:bg-white/10 rounded transition-colors"
                              title="Update Inventory"
                            >
                              <Database className="w-3 h-3" />
                            </button>
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="flex items-center gap-2">
                            <span
                              className={`px-2 py-1 rounded text-xs font-medium ${
                                item.qualityVerified
                                  ? "bg-emerald-400/20 text-emerald-400"
                                  : item.qualityFlagged
                                  ? "bg-red-400/20 text-red-400"
                                  : "bg-yellow-400/20 text-yellow-400"
                              }`}
                            >
                              {item.qualityVerified
                                ? "Verified"
                                : item.qualityFlagged
                                ? "Flagged"
                                : "Pending"}
                            </span>
                            <button
                              onClick={() =>
                                handleQualityVerification(
                                  item.id,
                                  !item.qualityVerified
                                )
                              }
                              className={`p-1 rounded transition-colors ${
                                item.qualityVerified
                                  ? "text-red-400 hover:text-red-300 hover:bg-red-400/10"
                                  : "text-emerald-400 hover:text-emerald-300 hover:bg-emerald-400/10"
                              }`}
                              title={
                                item.qualityVerified
                                  ? "Unverify Quality"
                                  : "Verify Quality"
                              }
                            >
                              {item.qualityVerified ? (
                                <X className="w-3 h-3" />
                              ) : (
                                <Check className="w-3 h-3" />
                              )}
                            </button>
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="flex items-center gap-2">
                            <span
                              className={`px-2 py-1 rounded text-xs font-medium ${
                                (item.rentalCount || 0) > 20
                                  ? "bg-emerald-400/20 text-emerald-400"
                                  : (item.rentalCount || 0) > 10
                                  ? "bg-blue-400/20 text-blue-400"
                                  : "bg-gray-400/20 text-gray-400"
                              }`}
                            >
                              {item.rentalCount || 0}
                            </span>
                            <span className="text-gray-400 text-xs">
                              {item.rentalCount > 20
                                ? "High"
                                : item.rentalCount > 10
                                ? "Medium"
                                : "Low"}
                            </span>
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <select
                            value={item.status}
                            onChange={(e) =>
                              handleStatusChange(item.id, e.target.value)
                            }
                            className={`bg-white/10 border border-white/20 rounded px-2 py-1 text-white text-sm ${
                              item.status === "active"
                                ? "border-emerald-400/50"
                                : item.status === "pending"
                                ? "border-yellow-400/50"
                                : "border-red-400/50"
                            }`}
                          >
                            <option value="active">Active</option>
                            <option value="pending">Pending</option>
                            <option value="suspended">Suspended</option>
                          </select>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-gray-300">
                          {item.location}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-gray-400 text-sm">
                          {new Date().toLocaleDateString()}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="flex gap-2">
                            <button
                              className="p-2 text-blue-400 hover:text-blue-300 hover:bg-white/10 rounded transition-colors"
                              onClick={() => handleEditItem(item)}
                              title="View Details"
                            >
                              <Eye className="w-4 h-4" />
                            </button>
                            <button
                              className="p-2 text-emerald-400 hover:text-emerald-300 hover:bg-white/10 rounded transition-colors"
                              onClick={() =>
                                handleQualityVerification(
                                  item.id,
                                  !item.qualityVerified
                                )
                              }
                              title={
                                item.qualityVerified
                                  ? "Unverify Quality"
                                  : "Verify Quality"
                              }
                            >
                              {item.qualityVerified ? (
                                <X className="w-4 h-4" />
                              ) : (
                                <Check className="w-4 h-4" />
                              )}
                            </button>
                            <button
                              className="p-2 text-red-400 hover:text-red-300 hover:bg-white/10 rounded transition-colors"
                              onClick={() => handleDeleteItem(item.id)}
                              title="Delete Item"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        );
    }
  };

  return (
    <div className="space-y-8">
      {/* View Mode Tabs */}
      <div className="flex flex-wrap gap-2 border-b border-white/10 pb-4">
        <button
          onClick={() => setViewMode("items")}
          className={`px-4 py-2 rounded-lg font-medium transition-colors ${
            viewMode === "items"
              ? "bg-emerald-400/20 text-emerald-400 border border-emerald-400/30"
              : "text-gray-400 hover:text-white hover:bg-white/10"
          }`}
        >
          <Package className="w-4 h-4 inline mr-2" />
          Item Management
        </button>
        <button
          onClick={() => setViewMode("inventory")}
          className={`px-4 py-2 rounded-lg font-medium transition-colors ${
            viewMode === "inventory"
              ? "bg-blue-400/20 text-blue-400 border border-blue-400/30"
              : "text-gray-400 hover:text-white hover:bg-white/10"
          }`}
        >
          <Database className="w-4 h-4 inline mr-2" />
          Inventory Control
        </button>
        <button
          onClick={() => setViewMode("quality")}
          className={`px-4 py-2 rounded-lg font-medium transition-colors ${
            viewMode === "quality"
              ? "bg-purple-400/20 text-purple-400 border border-purple-400/30"
              : "text-gray-400 hover:text-white hover:bg-white/10"
          }`}
        >
          <Shield className="w-4 h-4 inline mr-2" />
          Quality Control
        </button>
        <button
          onClick={() => setViewMode("verification")}
          className={`px-4 py-2 rounded-lg font-medium transition-colors ${
            viewMode === "verification"
              ? "bg-orange-400/20 text-orange-400 border border-orange-400/30"
              : "text-gray-400 hover:text-white hover:bg-white/10"
          }`}
        >
          <CheckCircle className="w-4 h-4 inline mr-2" />
          Verification & Compliance
        </button>
      </div>

      {/* Content based on view mode */}
      {renderViewModeContent()}

      {/* Item Detail/Edit Modal */}
      {showModal && selectedItem && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-gray-900 rounded-2xl border border-white/10 max-w-lg w-full">
            <div className="p-6 border-b border-white/10 flex items-center justify-between">
              <h3 className="text-xl font-bold text-white flex items-center gap-2">
                <Package className="w-5 h-5 text-blue-400" />
                Item Details
              </h3>
              <button
                onClick={() => setShowModal(false)}
                className="text-gray-400 hover:text-white transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-6 space-y-4">
              <div className="flex items-center gap-4">
                <img
                  src={editData.image}
                  alt={editData.name}
                  className="w-16 h-16 rounded-xl object-cover border-2 border-white/10"
                />
                <div>
                  <h4 className="text-white font-semibold">{editData.name}</h4>
                  <p className="text-gray-400 text-sm">{editData.category}</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <img
                  src={editData.ownerAvatar}
                  alt={editData.owner}
                  className="w-16 h-16 rounded-full object-cover border-2 border-white/10"
                />
                <div>
                  <h4 className="text-white font-semibold">{editData.owner}</h4>
                  <p className="text-gray-400 text-sm">{editData.location}</p>
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="text-gray-400 text-sm">Status</label>
                  <select
                    value={editData.status}
                    onChange={(e) =>
                      setEditData({ ...editData, status: e.target.value })
                    }
                    className="w-full px-4 py-2 bg-white/10 border border-white/20 rounded-xl text-white focus:outline-none focus:border-blue-400"
                  >
                    <option value="active">Active</option>
                    <option value="pending">Pending</option>
                    <option value="suspended">Suspended</option>
                  </select>
                </div>
                <div>
                  <label className="text-gray-400 text-sm">Price</label>
                  <input
                    type="number"
                    value={editData.price}
                    onChange={(e) =>
                      setEditData({
                        ...editData,
                        price: Number(e.target.value),
                      })
                    }
                    className="w-full px-4 py-2 bg-white/10 border border-white/20 rounded-xl text-white focus:outline-none focus:border-emerald-400"
                  />
                </div>
              </div>
              <div>
                <label className="text-gray-400 text-sm">Description</label>
                <textarea
                  rows={2}
                  value={editData.description}
                  onChange={(e) =>
                    setEditData({ ...editData, description: e.target.value })
                  }
                  className="w-full px-4 py-2 bg-white/10 border border-white/20 rounded-xl text-white focus:outline-none focus:border-blue-400"
                />
              </div>
              <div className="flex gap-4">
                <button
                  onClick={handleSaveEdit}
                  className="flex-1 px-4 py-2 bg-blue-400 text-black rounded-lg hover:bg-blue-500 transition-colors font-semibold"
                >
                  Save Changes
                </button>
                <button
                  onClick={() => handleDeleteItem(editData.id)}
                  className="flex-1 px-4 py-2 bg-red-400 text-white rounded-lg hover:bg-red-500 transition-colors font-semibold"
                >
                  Delete Item
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

// Payment & Commissions data
const paymentData = {
  totalRevenue: 154200,
  totalCommissions: 15420,
  pendingPayouts: 5230,
  completedPayouts: 10190,
  transactions: [
    {
      id: 1,
      user: "John Doe",
      type: "rental",
      amount: 45,
      commission: 4.5,
      status: "completed",
      date: "2024-02-15",
    },
    {
      id: 2,
      user: "Jane Smith",
      type: "rental",
      amount: 30,
      commission: 3.0,
      status: "pending",
      date: "2024-02-14",
    },
    {
      id: 3,
      user: "Bob Johnson",
      type: "rental",
      amount: 60,
      commission: 6.0,
      status: "completed",
      date: "2024-02-13",
    },
    {
      id: 4,
      user: "Alice Brown",
      type: "rental",
      amount: 25,
      commission: 2.5,
      status: "failed",
      date: "2024-02-12",
    },
    {
      id: 5,
      user: "Mike Wilson",
      type: "rental",
      amount: 80,
      commission: 8.0,
      status: "completed",
      date: "2024-02-11",
    },
  ],
  monthlyCommissions: [1200, 1350, 1420, 1380, 1520, 1542],
};

// Subscriptions data
const subscriptionData = {
  totalSubscribers: 1247,
  activeSubscriptions: 892,
  premiumUsers: 234,
  basicUsers: 658,
  revenue: 45600,
  monthlyGrowth: 12.5,
  churnRate: 2.3,
  avgRevenuePerUser: 38.5,
  subscriptions: [
    {
      id: 1,
      user: "John Doe",
      plan: "Premium",
      amount: 29.99,
      status: "active",
      startDate: "2024-01-15",
      endDate: "2024-02-15",
      features: ["Unlimited Rentals", "Priority Support", "Insurance Coverage"],
      paymentMethod: "Credit Card",
      autoRenew: true,
    },
    {
      id: 2,
      user: "Jane Smith",
      plan: "Basic",
      amount: 9.99,
      status: "active",
      startDate: "2024-01-20",
      endDate: "2024-02-20",
      features: ["5 Rentals/Month", "Email Support"],
      paymentMethod: "PayPal",
      autoRenew: true,
    },
    {
      id: 3,
      user: "Bob Johnson",
      plan: "Premium",
      amount: 29.99,
      status: "cancelled",
      startDate: "2024-01-10",
      endDate: "2024-02-10",
      features: ["Unlimited Rentals", "Priority Support", "Insurance Coverage"],
      paymentMethod: "Credit Card",
      autoRenew: false,
    },
    {
      id: 4,
      user: "Alice Brown",
      plan: "Basic",
      amount: 9.99,
      status: "active",
      startDate: "2024-01-25",
      endDate: "2024-02-25",
      features: ["5 Rentals/Month", "Email Support"],
      paymentMethod: "Credit Card",
      autoRenew: true,
    },
    {
      id: 5,
      user: "Mike Wilson",
      plan: "Premium",
      amount: 29.99,
      status: "active",
      startDate: "2024-01-30",
      endDate: "2024-02-30",
      features: ["Unlimited Rentals", "Priority Support", "Insurance Coverage"],
      paymentMethod: "PayPal",
      autoRenew: true,
    },
    {
      id: 6,
      user: "Sarah Davis",
      plan: "Enterprise",
      amount: 99.99,
      status: "active",
      startDate: "2024-01-05",
      endDate: "2024-02-05",
      features: [
        "Unlimited Rentals",
        "Priority Support",
        "Insurance Coverage",
        "API Access",
        "Custom Branding",
      ],
      paymentMethod: "Bank Transfer",
      autoRenew: true,
    },
  ],
};

// Collateral Approvals data
const collateralData = {
  pendingApprovals: 23,
  approvedToday: 8,
  rejectedToday: 3,
  totalApproved: 156,
  approvalRate: 87.5,
  avgProcessingTime: "2.1 hours",
  totalValue: 45600,
  approvals: [
    {
      id: 1,
      user: "John Doe",
      item: "Drill Set",
      value: 150,
      type: "Power Tools",
      status: "pending",
      submittedDate: "2024-02-15",
      collateralType: "Equipment",
      description: "Professional grade drill set with multiple attachments",
      images: ["drill1.jpg", "drill2.jpg"],
      documents: ["receipt.pdf", "warranty.pdf"],
      verificationStatus: "pending",
      riskScore: "low",
    },
    {
      id: 2,
      user: "Jane Smith",
      item: "Ladder",
      value: 80,
      type: "Safety Equipment",
      status: "approved",
      submittedDate: "2024-02-14",
      collateralType: "Equipment",
      description: "Aluminum extension ladder, 16ft height",
      images: ["ladder1.jpg"],
      documents: ["receipt.pdf"],
      verificationStatus: "verified",
      riskScore: "low",
    },
    {
      id: 3,
      user: "Bob Johnson",
      item: "Power Saw",
      value: 200,
      type: "Power Tools",
      status: "rejected",
      submittedDate: "2024-02-13",
      collateralType: "Equipment",
      description: "Circular saw with safety features",
      images: ["saw1.jpg"],
      documents: ["receipt.pdf"],
      verificationStatus: "failed",
      riskScore: "medium",
      rejectionReason: "Document verification failed",
    },
    {
      id: 4,
      user: "Alice Brown",
      item: "Tool Kit",
      value: 120,
      type: "Hand Tools",
      status: "pending",
      submittedDate: "2024-02-12",
      collateralType: "Equipment",
      description: "Complete hand tool set with case",
      images: ["tools1.jpg", "tools2.jpg"],
      documents: ["receipt.pdf"],
      verificationStatus: "pending",
      riskScore: "low",
    },
    {
      id: 5,
      user: "Mike Wilson",
      item: "Garden Tools",
      value: 95,
      type: "Garden Tools",
      status: "approved",
      submittedDate: "2024-02-11",
      collateralType: "Equipment",
      description: "Professional garden tool set",
      images: ["garden1.jpg"],
      documents: ["receipt.pdf"],
      verificationStatus: "verified",
      riskScore: "low",
    },
    {
      id: 6,
      user: "Sarah Davis",
      item: "Government ID",
      value: 0,
      type: "Identity Verification",
      status: "pending",
      submittedDate: "2024-02-10",
      collateralType: "Document",
      description: "Driver's license for identity verification",
      images: ["id_front.jpg", "id_back.jpg"],
      documents: [],
      verificationStatus: "pending",
      riskScore: "low",
    },
    {
      id: 7,
      user: "David Lee",
      item: "Security Deposit",
      value: 500,
      type: "Financial",
      status: "approved",
      submittedDate: "2024-02-09",
      collateralType: "Financial",
      description: "Cash security deposit for high-value rentals",
      images: [],
      documents: ["bank_statement.pdf"],
      verificationStatus: "verified",
      riskScore: "low",
    },
  ],
};

// Reports & Disputes data
const reportsData = {
  totalReports: 45,
  openDisputes: 12,
  resolvedToday: 8,
  averageResolutionTime: "2.3 days",
  satisfactionRate: 94.2,
  escalationRate: 8.5,
  reports: [
    {
      id: 1,
      reporter: "John Doe",
      reportedUser: "Jane Smith",
      reason: "Item not as described",
      status: "open",
      priority: "high",
      date: "2024-02-15",
      category: "Item Quality",
      description:
        "The drill set was missing several attachments that were listed in the description",
      evidence: ["photo1.jpg", "photo2.jpg"],
      requestedAction: "Refund",
      assignedTo: "Admin Team",
      lastUpdated: "2024-02-15 14:30",
    },
    {
      id: 2,
      reporter: "Bob Johnson",
      reportedUser: "Alice Brown",
      reason: "Late delivery",
      status: "in-progress",
      priority: "medium",
      date: "2024-02-14",
      category: "Service",
      description: "Item was delivered 2 hours after the agreed time",
      evidence: ["screenshot1.jpg"],
      requestedAction: "Partial Refund",
      assignedTo: "Support Team",
      lastUpdated: "2024-02-14 16:45",
    },
    {
      id: 3,
      reporter: "Mike Wilson",
      reportedUser: "Sarah Davis",
      reason: "Damaged item",
      status: "resolved",
      priority: "high",
      date: "2024-02-13",
      category: "Item Damage",
      description: "Ladder arrived with bent rungs and safety concerns",
      evidence: ["damage1.jpg", "damage2.jpg"],
      requestedAction: "Full Refund",
      assignedTo: "Admin Team",
      lastUpdated: "2024-02-13 11:20",
      resolution: "Full refund issued, item removed from platform",
    },
    {
      id: 4,
      reporter: "Emily Chen",
      reportedUser: "David Lee",
      reason: "No-show",
      status: "open",
      priority: "low",
      date: "2024-02-12",
      category: "Service",
      description: "Renter did not show up for scheduled pickup",
      evidence: ["message1.jpg"],
      requestedAction: "Compensation",
      assignedTo: "Support Team",
      lastUpdated: "2024-02-12 09:15",
    },
    {
      id: 5,
      reporter: "Lisa Wang",
      reportedUser: "Tom Harris",
      reason: "Payment issue",
      status: "resolved",
      priority: "medium",
      date: "2024-02-11",
      category: "Payment",
      description: "Double charge on credit card for single rental",
      evidence: ["statement1.jpg"],
      requestedAction: "Refund",
      assignedTo: "Finance Team",
      lastUpdated: "2024-02-11 13:40",
      resolution: "Refund processed, apology sent",
    },
    {
      id: 6,
      reporter: "Alex Rodriguez",
      reportedUser: "Maria Garcia",
      reason: "Inappropriate behavior",
      status: "open",
      priority: "high",
      date: "2024-02-10",
      category: "Conduct",
      description: "Renter made inappropriate comments during pickup",
      evidence: ["message2.jpg"],
      requestedAction: "Account Suspension",
      assignedTo: "Admin Team",
      lastUpdated: "2024-02-10 17:30",
    },
  ],
};

// Platform Settings data
const settingsData = {
  general: {
    platformName: "RentSmart",
    contactEmail: "support@rentsmart.com",
    supportPhone: "+1 234 567 890",
    timezone: "UTC-5",
    currency: "USD",
    language: "English",
    maintenanceMode: false,
    registrationEnabled: true,
    emailNotifications: true,
    smsNotifications: false,
  },
  fees: {
    platformFee: 10,
    transactionFee: 2.9,
    minimumPayout: 50,
    lateFee: 5,
    cancellationFee: 3,
    insuranceFee: 2,
  },
  security: {
    twoFactorAuth: true,
    sessionTimeout: 24,
    maxLoginAttempts: 5,
    passwordMinLength: 8,
    requireStrongPasswords: true,
    ipWhitelist: [],
    apiRateLimit: 1000,
    dataEncryption: true,
  },
  appearance: {
    theme: "dark",
    primaryColor: "#10b981",
    accentColor: "#3b82f6",
    logoUrl: "/logo.png",
    faviconUrl: "/favicon.ico",
    customCSS: "",
  },
  notifications: {
    emailAlerts: true,
    smsAlerts: false,
    pushNotifications: true,
    marketingEmails: false,
    systemUpdates: true,
    securityAlerts: true,
  },
  integrations: {
    stripeEnabled: true,
    paypalEnabled: true,
    googleAnalytics: true,
    facebookPixel: false,
    slackWebhook: "",
    zapierEnabled: false,
  },
};

const PaymentsCommissions = () => {
  const [transactions, setTransactions] = useState(paymentData.transactions);
  const [filter, setFilter] = useState("all");

  const filteredTransactions = transactions.filter(
    (t) => filter === "all" || t.status === filter
  );

  const getStatusColor = (status) => {
    switch (status) {
      case "completed":
        return "bg-green-400/20 text-green-400";
      case "pending":
        return "bg-yellow-400/20 text-yellow-400";
      case "failed":
        return "bg-red-400/20 text-red-400";
      default:
        return "bg-gray-400/20 text-gray-400";
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold text-white">
            Payments & Commissions
          </h2>
          <p className="text-gray-400">
            Manage platform payments and commission tracking
          </p>
        </div>
        <div className="flex gap-2">
          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            className="px-4 py-2 rounded-lg bg-white/10 border border-white/20 text-white focus:outline-none focus:border-emerald-400"
          >
            <option value="all">All Transactions</option>
            <option value="completed">Completed</option>
            <option value="pending">Pending</option>
            <option value="failed">Failed</option>
          </select>
          <button className="px-4 py-2 bg-emerald-400 text-black rounded-lg hover:bg-emerald-500 transition-colors flex items-center gap-2">
            <Download className="w-4 h-4" />
            Export
          </button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title="Total Revenue"
          value={paymentData.totalRevenue}
          change={15.2}
          icon={DollarSign}
          color="emerald"
        />
        <StatCard
          title="Total Commissions"
          value={paymentData.totalCommissions}
          change={12.8}
          icon={DollarSign}
          color="blue"
        />
        <StatCard
          title="Pending Payouts"
          value={paymentData.pendingPayouts}
          change={-5.3}
          icon={Clock}
          color="yellow"
        />
        <StatCard
          title="Completed Payouts"
          value={paymentData.completedPayouts}
          change={8.7}
          icon={CheckCircle}
          color="green"
        />
      </div>

      {/* Commission Chart */}
      <ChartCard title="Monthly Commission Trend">
        <div className="h-64 flex items-end justify-between space-x-2">
          {paymentData.monthlyCommissions.map((value, index) => (
            <div key={index} className="flex-1 flex flex-col items-center">
              <div
                className="w-full bg-gradient-to-t from-blue-400 to-blue-600 rounded-t"
                style={{
                  height: `${
                    (value / Math.max(...paymentData.monthlyCommissions)) * 200
                  }px`,
                }}
              />
              <span className="text-xs text-gray-400 mt-2">
                {["Jan", "Feb", "Mar", "Apr", "May", "Jun"][index]}
              </span>
            </div>
          ))}
        </div>
      </ChartCard>

      {/* Transactions Table */}
      <div className="bg-white/5 rounded-xl border border-white/10 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-white/10">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">
                  Transaction
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">
                  Amount
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">
                  Commission
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">
                  Status
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">
                  Date
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/10">
              {filteredTransactions.map((transaction) => (
                <tr key={transaction.id} className="hover:bg-white/5">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <div className="w-10 h-10 bg-emerald-400/20 rounded-full flex items-center justify-center">
                        <DollarSign className="w-5 h-5 text-emerald-400" />
                      </div>
                      <div className="ml-4">
                        <div className="text-sm font-medium text-white">
                          {transaction.user}
                        </div>
                        <div className="text-sm text-gray-400">
                          {transaction.type}
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-300">
                    ${transaction.amount}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-300">
                    ${transaction.commission}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span
                      className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(
                        transaction.status
                      )}`}
                    >
                      {transaction.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-300">
                    {transaction.date}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

const Subscriptions = () => {
  const [subscriptions, setSubscriptions] = useState(
    subscriptionData.subscriptions
  );
  const [filter, setFilter] = useState("all");
  const [selectedSubscription, setSelectedSubscription] = useState(null);
  const [viewMode, setViewMode] = useState("grid");

  const filteredSubscriptions = subscriptions.filter(
    (s) => filter === "all" || s.status === filter
  );

  const getStatusColor = (status) => {
    switch (status) {
      case "active":
        return "bg-green-400/20 text-green-400 border-green-400/30";
      case "cancelled":
        return "bg-red-400/20 text-red-400 border-red-400/30";
      case "expired":
        return "bg-gray-400/20 text-gray-400 border-gray-400/30";
      default:
        return "bg-gray-400/20 text-gray-400 border-gray-400/30";
    }
  };

  const getPlanColor = (plan) => {
    switch (plan) {
      case "Premium":
        return "bg-purple-400/20 text-purple-400 border-purple-400/30";
      case "Enterprise":
        return "bg-blue-400/20 text-blue-400 border-blue-400/30";
      case "Basic":
        return "bg-emerald-400/20 text-emerald-400 border-emerald-400/30";
      default:
        return "bg-gray-400/20 text-gray-400 border-gray-400/30";
    }
  };

  return (
    <div className="space-y-6">
      {/* Enhanced Header */}
      <div className="bg-gradient-to-r from-emerald-400/10 via-blue-400/10 to-purple-400/10 rounded-2xl border border-white/10 p-6">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <h2 className="text-3xl font-bold text-white flex items-center gap-3">
              <Crown className="w-8 h-8 text-yellow-400" />
              Subscriptions
            </h2>
            <p className="text-gray-300 mt-2">
              Manage user subscriptions and premium features with advanced
              analytics
            </p>
          </div>
          <div className="flex gap-3">
            <div className="hidden md:flex bg-white/10 rounded-xl p-1">
              <button
                onClick={() => setViewMode("grid")}
                className={`p-2 rounded-lg transition-all ${
                  viewMode === "grid"
                    ? "bg-blue-400 text-black"
                    : "text-gray-400 hover:text-white"
                }`}
              >
                <BarChart3 className="w-5 h-5" />
              </button>
              <button
                onClick={() => setViewMode("list")}
                className={`p-2 rounded-lg transition-all ${
                  viewMode === "list"
                    ? "bg-blue-400 text-black"
                    : "text-gray-400 hover:text-white"
                }`}
              >
                <List className="w-5 h-5" />
              </button>
            </div>
            <select
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
              className="px-4 py-2 rounded-xl bg-white/10 border border-white/20 text-white focus:outline-none focus:border-emerald-400"
            >
              <option value="all">All Plans</option>
              <option value="active">Active</option>
              <option value="cancelled">Cancelled</option>
              <option value="expired">Expired</option>
            </select>
            <button className="px-6 py-2 bg-emerald-400 text-black rounded-xl hover:bg-emerald-500 transition-all duration-200 flex items-center gap-2 font-semibold">
              <Download className="w-4 h-4" />
              Export
            </button>
          </div>
        </div>
      </div>

      {/* Enhanced Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-gradient-to-br from-emerald-400/20 to-emerald-600/20 rounded-2xl border border-emerald-400/30 p-6 hover:scale-105 transition-all duration-300">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-emerald-400 text-sm font-medium">
                Total Subscribers
              </p>
              <p className="text-3xl font-bold text-white">
                {subscriptionData.totalSubscribers}
              </p>
              <p className="text-emerald-400 text-sm flex items-center gap-1">
                <TrendingUp className="w-4 h-4" />+
                {subscriptionData.monthlyGrowth}%
              </p>
            </div>
            <div className="w-12 h-12 bg-emerald-400/20 rounded-xl flex items-center justify-center">
              <Users className="w-6 h-6 text-emerald-400" />
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-br from-green-400/20 to-green-600/20 rounded-2xl border border-green-400/30 p-6 hover:scale-105 transition-all duration-300">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-green-400 text-sm font-medium">
                Active Subscriptions
              </p>
              <p className="text-3xl font-bold text-white">
                {subscriptionData.activeSubscriptions}
              </p>
              <p className="text-green-400 text-sm flex items-center gap-1">
                <CheckCircle className="w-4 h-4" />
                {(
                  (subscriptionData.activeSubscriptions /
                    subscriptionData.totalSubscribers) *
                  100
                ).toFixed(1)}
                % active
              </p>
            </div>
            <div className="w-12 h-12 bg-green-400/20 rounded-xl flex items-center justify-center">
              <CheckCircle className="w-6 h-6 text-green-400" />
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-br from-purple-400/20 to-purple-600/20 rounded-2xl border border-purple-400/30 p-6 hover:scale-105 transition-all duration-300">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-purple-400 text-sm font-medium">
                Premium Users
              </p>
              <p className="text-3xl font-bold text-white">
                {subscriptionData.premiumUsers}
              </p>
              <p className="text-purple-400 text-sm flex items-center gap-1">
                <Crown className="w-4 h-4" />$
                {subscriptionData.avgRevenuePerUser} ARPU
              </p>
            </div>
            <div className="w-12 h-12 bg-purple-400/20 rounded-xl flex items-center justify-center">
              <Crown className="w-6 h-6 text-purple-400" />
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-br from-blue-400/20 to-blue-600/20 rounded-2xl border border-blue-400/30 p-6 hover:scale-105 transition-all duration-300">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-blue-400 text-sm font-medium">
                Monthly Revenue
              </p>
              <p className="text-3xl font-bold text-white">
                ${subscriptionData.revenue.toLocaleString()}
              </p>
              <p className="text-blue-400 text-sm flex items-center gap-1">
                <DollarSign className="w-4 h-4" />
                +18.2% this month
              </p>
            </div>
            <div className="w-12 h-12 bg-blue-400/20 rounded-xl flex items-center justify-center">
              <DollarSign className="w-6 h-6 text-blue-400" />
            </div>
          </div>
        </div>
      </div>

      {/* Subscriptions Grid/List View */}
      {viewMode === "grid" ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredSubscriptions.map((subscription) => (
            <div
              key={subscription.id}
              className="bg-white/5 rounded-2xl border border-white/10 p-6 hover:border-emerald-400/30 transition-all duration-300 cursor-pointer group"
              onClick={() => setSelectedSubscription(subscription)}
            >
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-emerald-400/20 rounded-xl flex items-center justify-center">
                    <Crown className="w-6 h-6 text-emerald-400" />
                  </div>
                  <div>
                    <h3 className="text-white font-semibold">
                      {subscription.user}
                    </h3>
                    <span
                      className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full border ${getPlanColor(
                        subscription.plan
                      )}`}
                    >
                      {subscription.plan}
                    </span>
                  </div>
                </div>
                <span
                  className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full border ${getStatusColor(
                    subscription.status
                  )}`}
                >
                  {subscription.status}
                </span>
              </div>

              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-gray-400 text-sm">Amount</span>
                  <span className="text-white font-semibold">
                    ${subscription.amount}
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-400 text-sm">Payment</span>
                  <span className="text-emerald-400 text-sm">
                    {subscription.paymentMethod}
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-400 text-sm">Auto Renew</span>
                  <span
                    className={`text-sm ${
                      subscription.autoRenew ? "text-green-400" : "text-red-400"
                    }`}
                  >
                    {subscription.autoRenew ? "Yes" : "No"}
                  </span>
                </div>
              </div>

              <div className="mt-4 pt-4 border-t border-white/10">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-400">Features</span>
                  <span className="text-emerald-400">
                    {subscription.features.length}
                  </span>
                </div>
                <div className="mt-2 flex flex-wrap gap-1">
                  {subscription.features.slice(0, 2).map((feature, idx) => (
                    <span
                      key={idx}
                      className="px-2 py-1 bg-white/10 rounded-lg text-xs text-gray-300"
                    >
                      {feature}
                    </span>
                  ))}
                  {subscription.features.length > 2 && (
                    <span className="px-2 py-1 bg-emerald-400/20 rounded-lg text-xs text-emerald-400">
                      +{subscription.features.length - 2} more
                    </span>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="bg-white/5 rounded-2xl border border-white/10 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-white/10">
                <tr>
                  <th className="px-6 py-4 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">
                    User
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">
                    Plan
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">
                    Amount
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">
                    Status
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">
                    Payment
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">
                    Auto Renew
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10">
                {filteredSubscriptions.map((subscription) => (
                  <tr
                    key={subscription.id}
                    className="hover:bg-white/5 transition-colors"
                  >
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <div className="w-10 h-10 bg-emerald-400/20 rounded-full flex items-center justify-center">
                          <Crown className="w-5 h-5 text-emerald-400" />
                        </div>
                        <div className="ml-4">
                          <div className="text-sm font-medium text-white">
                            {subscription.user}
                          </div>
                          <div className="text-sm text-gray-400">
                            {subscription.startDate} - {subscription.endDate}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span
                        className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full border ${getPlanColor(
                          subscription.plan
                        )}`}
                      >
                        {subscription.plan}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-white font-semibold">
                      ${subscription.amount}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span
                        className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full border ${getStatusColor(
                          subscription.status
                        )}`}
                      >
                        {subscription.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-300">
                      {subscription.paymentMethod}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span
                        className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${
                          subscription.autoRenew
                            ? "bg-green-400/20 text-green-400 border border-green-400/30"
                            : "bg-red-400/20 text-red-400 border border-red-400/30"
                        }`}
                      >
                        {subscription.autoRenew ? "Yes" : "No"}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                      <div className="flex items-center gap-2">
                        <button className="p-1 text-emerald-400 hover:text-emerald-300 transition-colors">
                          <Edit className="w-4 h-4" />
                        </button>
                        <button className="p-1 text-red-400 hover:text-red-300 transition-colors">
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Subscription Detail Modal */}
      {selectedSubscription && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-gray-900 rounded-2xl border border-white/10 max-w-2xl w-full max-h-[80vh] overflow-y-auto">
            <div className="p-6 border-b border-white/10">
              <div className="flex items-center justify-between">
                <h3 className="text-xl font-bold text-white flex items-center gap-2">
                  <Crown className="w-5 h-5 text-emerald-400" />
                  {selectedSubscription.plan} Subscription
                </h3>
                <button
                  onClick={() => setSelectedSubscription(null)}
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>
            <div className="p-6 space-y-6">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-gray-400 text-sm">User</label>
                  <p className="text-white font-medium">
                    {selectedSubscription.user}
                  </p>
                </div>
                <div>
                  <label className="text-gray-400 text-sm">Plan</label>
                  <span
                    className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full border ${getPlanColor(
                      selectedSubscription.plan
                    )}`}
                  >
                    {selectedSubscription.plan}
                  </span>
                </div>
                <div>
                  <label className="text-gray-400 text-sm">Amount</label>
                  <p className="text-white font-semibold">
                    ${selectedSubscription.amount}
                  </p>
                </div>
                <div>
                  <label className="text-gray-400 text-sm">Status</label>
                  <span
                    className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full border ${getStatusColor(
                      selectedSubscription.status
                    )}`}
                  >
                    {selectedSubscription.status}
                  </span>
                </div>
                <div>
                  <label className="text-gray-400 text-sm">
                    Payment Method
                  </label>
                  <p className="text-white">
                    {selectedSubscription.paymentMethod}
                  </p>
                </div>
                <div>
                  <label className="text-gray-400 text-sm">Auto Renew</label>
                  <span
                    className={`text-sm ${
                      selectedSubscription.autoRenew
                        ? "text-green-400"
                        : "text-red-400"
                    }`}
                  >
                    {selectedSubscription.autoRenew ? "Yes" : "No"}
                  </span>
                </div>
              </div>

              <div>
                <label className="text-gray-400 text-sm">Features</label>
                <div className="mt-2 flex flex-wrap gap-2">
                  {selectedSubscription.features.map((feature, idx) => (
                    <span
                      key={idx}
                      className="px-3 py-1 bg-emerald-400/20 rounded-lg text-sm text-emerald-400 border border-emerald-400/30"
                    >
                      {feature}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex space-x-3">
                <button className="flex-1 px-4 py-2 bg-emerald-400 text-black rounded-lg hover:bg-emerald-500 transition-colors font-semibold">
                  Edit Subscription
                </button>
                <button className="flex-1 px-4 py-2 bg-red-400 text-white rounded-lg hover:bg-red-500 transition-colors font-semibold">
                  Cancel Subscription
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

const CollateralApprovals = () => {
  const [approvals, setApprovals] = useState(collateralData.approvals);
  const [filter, setFilter] = useState("all");
  const [selectedApproval, setSelectedApproval] = useState(null);
  const [viewMode, setViewMode] = useState("grid");

  const filteredApprovals = approvals.filter(
    (a) => filter === "all" || a.status === filter
  );

  const handleStatusChange = (approvalId, newStatus) => {
    setApprovals(
      approvals.map((a) =>
        a.id === approvalId ? { ...a, status: newStatus } : a
      )
    );
  };

  const getStatusColor = (status) => {
    switch (status) {
      case "approved":
        return "bg-green-400/20 text-green-400 border-green-400/30";
      case "pending":
        return "bg-yellow-400/20 text-yellow-400 border-yellow-400/30";
      case "rejected":
        return "bg-red-400/20 text-red-400 border-red-400/30";
      default:
        return "bg-gray-400/20 text-gray-400 border-gray-400/30";
    }
  };

  const getRiskColor = (risk) => {
    switch (risk) {
      case "low":
        return "bg-green-400/20 text-green-400 border-green-400/30";
      case "medium":
        return "bg-yellow-400/20 text-yellow-400 border-yellow-400/30";
      case "high":
        return "bg-red-400/20 text-red-400 border-red-400/30";
      default:
        return "bg-gray-400/20 text-gray-400 border-gray-400/30";
    }
  };

  const getCollateralIcon = (type) => {
    switch (type) {
      case "Equipment":
        return Package;
      case "Document":
        return FileText;
      case "Financial":
        return CreditCard;
      default:
        return Package;
    }
  };

  return (
    <div className="space-y-6">
      {/* Enhanced Header */}
      <div className="bg-gradient-to-r from-blue-400/10 via-purple-400/10 to-emerald-400/10 rounded-2xl border border-white/10 p-6">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <h2 className="text-3xl font-bold text-white flex items-center gap-3">
              <Shield className="w-8 h-8 text-blue-400" />
              Collateral Approvals
            </h2>
            <p className="text-gray-300 mt-2">
              Review and approve user collateral submissions with advanced
              verification
            </p>
          </div>
          <div className="flex gap-3">
            <div className="hidden md:flex bg-white/10 rounded-xl p-1">
              <button
                onClick={() => setViewMode("grid")}
                className={`p-2 rounded-lg transition-all ${
                  viewMode === "grid"
                    ? "bg-blue-400 text-black"
                    : "text-gray-400 hover:text-white"
                }`}
              >
                <BarChart3 className="w-5 h-5" />
              </button>
              <button
                onClick={() => setViewMode("list")}
                className={`p-2 rounded-lg transition-all ${
                  viewMode === "list"
                    ? "bg-blue-400 text-black"
                    : "text-gray-400 hover:text-white"
                }`}
              >
                <List className="w-5 h-5" />
              </button>
            </div>
            <select
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
              className="px-4 py-2 rounded-xl bg-white/10 border border-white/20 text-white focus:outline-none focus:border-blue-400"
            >
              <option value="all">All Types</option>
              <option value="pending">Pending</option>
              <option value="approved">Approved</option>
              <option value="rejected">Rejected</option>
            </select>
            <button className="px-6 py-2 bg-blue-400 text-black rounded-xl hover:bg-blue-500 transition-all duration-200 flex items-center gap-2 font-semibold">
              <Download className="w-4 h-4" />
              Export
            </button>
          </div>
        </div>
      </div>

      {/* Enhanced Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-gradient-to-br from-yellow-400/20 to-yellow-600/20 rounded-2xl border border-yellow-400/30 p-6 hover:scale-105 transition-all duration-300">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-yellow-400 text-sm font-medium">
                Pending Approvals
              </p>
              <p className="text-3xl font-bold text-white">
                {collateralData.pendingApprovals}
              </p>
              <p className="text-yellow-400 text-sm flex items-center gap-1">
                <Clock className="w-4 h-4" />
                {collateralData.avgProcessingTime} avg
              </p>
            </div>
            <div className="w-12 h-12 bg-yellow-400/20 rounded-xl flex items-center justify-center">
              <Clock className="w-6 h-6 text-yellow-400" />
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-br from-green-400/20 to-green-600/20 rounded-2xl border border-green-400/30 p-6 hover:scale-105 transition-all duration-300">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-green-400 text-sm font-medium">
                Approved Today
              </p>
              <p className="text-3xl font-bold text-white">
                {collateralData.approvedToday}
              </p>
              <p className="text-green-400 text-sm flex items-center gap-1">
                <CheckCircle className="w-4 h-4" />
                {collateralData.approvalRate}% rate
              </p>
            </div>
            <div className="w-12 h-12 bg-green-400/20 rounded-xl flex items-center justify-center">
              <CheckCircle className="w-6 h-6 text-green-400" />
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-br from-red-400/20 to-red-600/20 rounded-2xl border border-red-400/30 p-6 hover:scale-105 transition-all duration-300">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-red-400 text-sm font-medium">Rejected Today</p>
              <p className="text-3xl font-bold text-white">
                {collateralData.rejectedToday}
              </p>
              <p className="text-red-400 text-sm flex items-center gap-1">
                <AlertTriangle className="w-4 h-4" />
                Quality control
              </p>
            </div>
            <div className="w-12 h-12 bg-red-400/20 rounded-xl flex items-center justify-center">
              <AlertTriangle className="w-6 h-6 text-red-400" />
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-br from-blue-400/20 to-blue-600/20 rounded-2xl border border-blue-400/30 p-6 hover:scale-105 transition-all duration-300">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-blue-400 text-sm font-medium">Total Value</p>
              <p className="text-3xl font-bold text-white">
                ${collateralData.totalValue.toLocaleString()}
              </p>
              <p className="text-blue-400 text-sm flex items-center gap-1">
                <Shield className="w-4 h-4" />
                Protected assets
              </p>
            </div>
            <div className="w-12 h-12 bg-blue-400/20 rounded-xl flex items-center justify-center">
              <Shield className="w-6 h-6 text-blue-400" />
            </div>
          </div>
        </div>
      </div>

      {/* Collateral Grid/List View */}
      {viewMode === "grid" ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredApprovals.map((approval) => {
            const CollateralIcon = getCollateralIcon(approval.collateralType);
            return (
              <div
                key={approval.id}
                className="bg-white/5 rounded-2xl border border-white/10 p-6 hover:border-blue-400/30 transition-all duration-300 cursor-pointer group"
                onClick={() => setSelectedApproval(approval)}
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-blue-400/20 rounded-xl flex items-center justify-center">
                      <CollateralIcon className="w-6 h-6 text-blue-400" />
                    </div>
                    <div>
                      <h3 className="text-white font-semibold">
                        {approval.item}
                      </h3>
                      <span className="text-gray-400 text-sm">
                        {approval.user}
                      </span>
                    </div>
                  </div>
                  <span
                    className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full border ${getStatusColor(
                      approval.status
                    )}`}
                  >
                    {approval.status}
                  </span>
                </div>

                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-gray-400 text-sm">Type</span>
                    <span className="text-blue-400 text-sm">
                      {approval.collateralType}
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-400 text-sm">Value</span>
                    <span className="text-white font-semibold">
                      ${approval.value}
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-400 text-sm">Risk</span>
                    <span
                      className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full border ${getRiskColor(
                        approval.riskScore
                      )}`}
                    >
                      {approval.riskScore}
                    </span>
                  </div>
                </div>

                <div className="mt-4 pt-4 border-t border-white/10">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-400">Documents</span>
                    <span className="text-blue-400">
                      {approval.documents.length}
                    </span>
                  </div>
                  <div className="mt-2 flex flex-wrap gap-1">
                    {approval.images.slice(0, 2).map((image, idx) => (
                      <span
                        key={idx}
                        className="px-2 py-1 bg-white/10 rounded-lg text-xs text-gray-300"
                      >
                        {image}
                      </span>
                    ))}
                    {approval.images.length > 2 && (
                      <span className="px-2 py-1 bg-blue-400/20 rounded-lg text-xs text-blue-400">
                        +{approval.images.length - 2} more
                      </span>
                    )}
                  </div>
                </div>

                <div className="mt-4 flex gap-2">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handleStatusChange(approval.id, "approved");
                    }}
                    className="flex-1 px-3 py-2 bg-green-400 text-black rounded-lg hover:bg-green-500 transition-colors text-sm font-medium"
                  >
                    Approve
                  </button>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handleStatusChange(approval.id, "rejected");
                    }}
                    className="flex-1 px-3 py-2 bg-red-400 text-white rounded-lg hover:bg-red-500 transition-colors text-sm font-medium"
                  >
                    Reject
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="bg-white/5 rounded-2xl border border-white/10 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-white/10">
                <tr>
                  <th className="px-6 py-4 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">
                    Item
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">
                    User
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">
                    Type
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">
                    Value
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">
                    Risk
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">
                    Status
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">
                    Submitted
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10">
                {filteredApprovals.map((approval) => {
                  const CollateralIcon = getCollateralIcon(
                    approval.collateralType
                  );
                  return (
                    <tr
                      key={approval.id}
                      className="hover:bg-white/5 transition-colors"
                    >
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center">
                          <div className="w-10 h-10 bg-blue-400/20 rounded-lg flex items-center justify-center">
                            <CollateralIcon className="w-5 h-5 text-blue-400" />
                          </div>
                          <div className="ml-4">
                            <div className="text-sm font-medium text-white">
                              {approval.item}
                            </div>
                            <div className="text-sm text-gray-400">
                              {approval.description}
                            </div>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-300">
                        {approval.user}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className="inline-flex px-2 py-1 text-xs font-semibold rounded-full bg-gray-400/20 text-gray-400 border border-gray-400/30">
                          {approval.collateralType}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-white font-semibold">
                        ${approval.value}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span
                          className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full border ${getRiskColor(
                            approval.riskScore
                          )}`}
                        >
                          {approval.riskScore}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span
                          className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full border ${getStatusColor(
                            approval.status
                          )}`}
                        >
                          {approval.status}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-300">
                        {approval.submittedDate}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() =>
                              handleStatusChange(approval.id, "approved")
                            }
                            className="p-1 text-green-400 hover:text-green-300 transition-colors"
                            title="Approve"
                          >
                            <Check className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() =>
                              handleStatusChange(approval.id, "rejected")
                            }
                            className="p-1 text-red-400 hover:text-red-300 transition-colors"
                            title="Reject"
                          >
                            <X className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => setSelectedApproval(approval)}
                            className="p-1 text-blue-400 hover:text-blue-300 transition-colors"
                            title="View Details"
                          >
                            <Eye className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Collateral Detail Modal */}
      {selectedApproval && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-gray-900 rounded-2xl border border-white/10 max-w-4xl w-full max-h-[80vh] overflow-y-auto">
            <div className="p-6 border-b border-white/10">
              <div className="flex items-center justify-between">
                <h3 className="text-xl font-bold text-white flex items-center gap-2">
                  <Shield className="w-5 h-5 text-blue-400" />
                  Collateral Review - {selectedApproval.item}
                </h3>
                <button
                  onClick={() => setSelectedApproval(null)}
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>
            <div className="p-6 space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div>
                    <label className="text-gray-400 text-sm">User</label>
                    <p className="text-white font-medium">
                      {selectedApproval.user}
                    </p>
                  </div>
                  <div>
                    <label className="text-gray-400 text-sm">Item</label>
                    <p className="text-white font-medium">
                      {selectedApproval.item}
                    </p>
                  </div>
                  <div>
                    <label className="text-gray-400 text-sm">Description</label>
                    <p className="text-gray-300">
                      {selectedApproval.description}
                    </p>
                  </div>
                  <div>
                    <label className="text-gray-400 text-sm">Value</label>
                    <p className="text-white font-semibold">
                      ${selectedApproval.value}
                    </p>
                  </div>
                </div>
                <div className="space-y-4">
                  <div>
                    <label className="text-gray-400 text-sm">Type</label>
                    <span className="inline-flex px-2 py-1 text-xs font-semibold rounded-full bg-gray-400/20 text-gray-400 border border-gray-400/30">
                      {selectedApproval.collateralType}
                    </span>
                  </div>
                  <div>
                    <label className="text-gray-400 text-sm">Risk Score</label>
                    <span
                      className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full border ${getRiskColor(
                        selectedApproval.riskScore
                      )}`}
                    >
                      {selectedApproval.riskScore}
                    </span>
                  </div>
                  <div>
                    <label className="text-gray-400 text-sm">Status</label>
                    <span
                      className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full border ${getStatusColor(
                        selectedApproval.status
                      )}`}
                    >
                      {selectedApproval.status}
                    </span>
                  </div>
                  <div>
                    <label className="text-gray-400 text-sm">Submitted</label>
                    <p className="text-gray-300">
                      {selectedApproval.submittedDate}
                    </p>
                  </div>
                </div>
              </div>

              {selectedApproval.images.length > 0 && (
                <div>
                  <label className="text-gray-400 text-sm">Images</label>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {selectedApproval.images.map((image, idx) => (
                      <div
                        key={idx}
                        className="w-20 h-20 bg-white/10 rounded-lg flex items-center justify-center"
                      >
                        <FileImage className="w-8 h-8 text-gray-400" />
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {selectedApproval.documents.length > 0 && (
                <div>
                  <label className="text-gray-400 text-sm">Documents</label>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {selectedApproval.documents.map((doc, idx) => (
                      <div
                        key={idx}
                        className="px-3 py-2 bg-white/10 rounded-lg text-sm text-gray-300 flex items-center gap-2"
                      >
                        <File className="w-4 h-4" />
                        {doc}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {selectedApproval.rejectionReason && (
                <div>
                  <label className="text-gray-400 text-sm">
                    Rejection Reason
                  </label>
                  <p className="text-red-400 mt-1">
                    {selectedApproval.rejectionReason}
                  </p>
                </div>
              )}

              <div className="flex space-x-3">
                <button
                  onClick={() => {
                    handleStatusChange(selectedApproval.id, "approved");
                    setSelectedApproval(null);
                  }}
                  className="flex-1 px-4 py-2 bg-green-400 text-black rounded-lg hover:bg-green-500 transition-colors font-semibold"
                >
                  Approve Collateral
                </button>
                <button
                  onClick={() => {
                    handleStatusChange(selectedApproval.id, "rejected");
                    setSelectedApproval(null);
                  }}
                  className="flex-1 px-4 py-2 bg-red-400 text-white rounded-lg hover:bg-red-500 transition-colors font-semibold"
                >
                  Reject Collateral
                </button>
                <button
                  onClick={() => setSelectedApproval(null)}
                  className="px-4 py-2 bg-gray-400 text-white rounded-lg hover:bg-gray-500 transition-colors font-semibold"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

const ReportsDisputes = () => {
  const [reports, setReports] = useState(reportsData.reports);
  const [filter, setFilter] = useState("all");
  const [selectedReport, setSelectedReport] = useState(null);
  const [viewMode, setViewMode] = useState("grid");

  const filteredReports = reports.filter(
    (r) => filter === "all" || r.status === filter
  );

  const handleStatusChange = (reportId, newStatus) => {
    setReports(
      reports.map((r) => (r.id === reportId ? { ...r, status: newStatus } : r))
    );
  };

  const getStatusColor = (status) => {
    switch (status) {
      case "open":
        return "bg-red-400/20 text-red-400 border-red-400/30";
      case "in-progress":
        return "bg-yellow-400/20 text-yellow-400 border-yellow-400/30";
      case "resolved":
        return "bg-green-400/20 text-green-400 border-green-400/30";
      default:
        return "bg-gray-400/20 text-gray-400 border-gray-400/30";
    }
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case "high":
        return "bg-red-400/20 text-red-400 border-red-400/30";
      case "medium":
        return "bg-yellow-400/20 text-yellow-400 border-yellow-400/30";
      case "low":
        return "bg-green-400/20 text-green-400 border-green-400/30";
      default:
        return "bg-gray-400/20 text-gray-400 border-gray-400/30";
    }
  };

  const getCategoryIcon = (category) => {
    switch (category) {
      case "Item Quality":
        return Package;
      case "Service":
        return MessageSquare;
      case "Item Damage":
        return AlertTriangle;
      case "Payment":
        return CreditCard;
      case "Conduct":
        return UserX;
      default:
        return AlertTriangle;
    }
  };

  return (
    <div className="space-y-6">
      {/* Enhanced Header */}
      <div className="bg-gradient-to-r from-red-400/10 via-orange-400/10 to-yellow-400/10 rounded-2xl border border-white/10 p-6">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <h2 className="text-3xl font-bold text-white flex items-center gap-3">
              <AlertTriangle className="w-8 h-8 text-red-400" />
              Reports & Disputes
            </h2>
            <p className="text-gray-300 mt-2">
              Handle user reports and dispute resolution with advanced tracking
            </p>
          </div>
          <div className="flex gap-3">
            <div className="hidden md:flex bg-white/10 rounded-xl p-1">
              <button
                onClick={() => setViewMode("grid")}
                className={`p-2 rounded-lg transition-all ${
                  viewMode === "grid"
                    ? "bg-red-400 text-black"
                    : "text-gray-400 hover:text-white"
                }`}
              >
                <BarChart3 className="w-5 h-5" />
              </button>
              <button
                onClick={() => setViewMode("list")}
                className={`p-2 rounded-lg transition-all ${
                  viewMode === "list"
                    ? "bg-red-400 text-black"
                    : "text-gray-400 hover:text-white"
                }`}
              >
                <List className="w-5 h-5" />
              </button>
            </div>
            <select
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
              className="px-4 py-2 rounded-xl bg-white/10 border border-white/20 text-white focus:outline-none focus:border-red-400"
            >
              <option value="all">All Reports</option>
              <option value="open">Open</option>
              <option value="in-progress">In Progress</option>
              <option value="resolved">Resolved</option>
            </select>
            <button className="px-6 py-2 bg-red-400 text-black rounded-xl hover:bg-red-500 transition-all duration-200 flex items-center gap-2 font-semibold">
              <Download className="w-4 h-4" />
              Export
            </button>
          </div>
        </div>
      </div>

      {/* Enhanced Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-gradient-to-br from-blue-400/20 to-blue-600/20 rounded-2xl border border-blue-400/30 p-6 hover:scale-105 transition-all duration-300">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-blue-400 text-sm font-medium">Total Reports</p>
              <p className="text-3xl font-bold text-white">
                {reportsData.totalReports}
              </p>
              <p className="text-blue-400 text-sm flex items-center gap-1">
                <FileText className="w-4 h-4" />
                This month
              </p>
            </div>
            <div className="w-12 h-12 bg-blue-400/20 rounded-xl flex items-center justify-center">
              <FileText className="w-6 h-6 text-blue-400" />
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-br from-red-400/20 to-red-600/20 rounded-2xl border border-red-400/30 p-6 hover:scale-105 transition-all duration-300">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-red-400 text-sm font-medium">Open Disputes</p>
              <p className="text-3xl font-bold text-white">
                {reportsData.openDisputes}
              </p>
              <p className="text-red-400 text-sm flex items-center gap-1">
                <AlertTriangle className="w-4 h-4" />
                Need attention
              </p>
            </div>
            <div className="w-12 h-12 bg-red-400/20 rounded-xl flex items-center justify-center">
              <AlertTriangle className="w-6 h-6 text-red-400" />
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-br from-green-400/20 to-green-600/20 rounded-2xl border border-green-400/30 p-6 hover:scale-105 transition-all duration-300">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-green-400 text-sm font-medium">
                Resolved Today
              </p>
              <p className="text-3xl font-bold text-white">
                {reportsData.resolvedToday}
              </p>
              <p className="text-green-400 text-sm flex items-center gap-1">
                <CheckCircle className="w-4 h-4" />
                {reportsData.satisfactionRate}% satisfaction
              </p>
            </div>
            <div className="w-12 h-12 bg-green-400/20 rounded-xl flex items-center justify-center">
              <CheckCircle className="w-6 h-6 text-green-400" />
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-br from-purple-400/20 to-purple-600/20 rounded-2xl border border-purple-400/30 p-6 hover:scale-105 transition-all duration-300">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-purple-400 text-sm font-medium">
                Avg Resolution
              </p>
              <p className="text-3xl font-bold text-white">
                {reportsData.averageResolutionTime}
              </p>
              <p className="text-purple-400 text-sm flex items-center gap-1">
                <Clock className="w-4 h-4" />
                Target: 2 days
              </p>
            </div>
            <div className="w-12 h-12 bg-purple-400/20 rounded-xl flex items-center justify-center">
              <Clock className="w-6 h-6 text-purple-400" />
            </div>
          </div>
        </div>
      </div>

      {/* Reports Grid/List View */}
      {viewMode === "grid" ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredReports.map((report) => {
            const CategoryIcon = getCategoryIcon(report.category);
            return (
              <div
                key={report.id}
                className="bg-white/5 rounded-2xl border border-white/10 p-6 hover:border-red-400/30 transition-all duration-300 cursor-pointer group"
                onClick={() => setSelectedReport(report)}
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-red-400/20 rounded-xl flex items-center justify-center">
                      <CategoryIcon className="w-6 h-6 text-red-400" />
                    </div>
                    <div>
                      <h3 className="text-white font-semibold">#{report.id}</h3>
                      <span className="text-gray-400 text-sm">
                        {report.category}
                      </span>
                    </div>
                  </div>
                  <span
                    className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full border ${getStatusColor(
                      report.status
                    )}`}
                  >
                    {report.status}
                  </span>
                </div>

                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-gray-400 text-sm">Reporter</span>
                    <span className="text-white text-sm">
                      {report.reporter}
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-400 text-sm">Reported</span>
                    <span className="text-white text-sm">
                      {report.reportedUser}
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-400 text-sm">Priority</span>
                    <span
                      className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full border ${getPriorityColor(
                        report.priority
                      )}`}
                    >
                      {report.priority}
                    </span>
                  </div>
                </div>

                <div className="mt-4 pt-4 border-t border-white/10">
                  <p className="text-gray-300 text-sm line-clamp-2">
                    {report.description}
                  </p>
                </div>

                <div className="mt-4 flex gap-2">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handleStatusChange(report.id, "resolved");
                    }}
                    className="flex-1 px-3 py-2 bg-green-400 text-black rounded-lg hover:bg-green-500 transition-colors text-sm font-medium"
                  >
                    Resolve
                  </button>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      setSelectedReport(report);
                    }}
                    className="flex-1 px-3 py-2 bg-blue-400 text-white rounded-lg hover:bg-blue-500 transition-colors text-sm font-medium"
                  >
                    View Details
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="bg-white/5 rounded-2xl border border-white/10 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-white/10">
                <tr>
                  <th className="px-6 py-4 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">
                    Report
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">
                    Category
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">
                    Reporter
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">
                    Reported User
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">
                    Priority
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">
                    Status
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">
                    Date
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10">
                {filteredReports.map((report) => {
                  const CategoryIcon = getCategoryIcon(report.category);
                  return (
                    <tr
                      key={report.id}
                      className="hover:bg-white/5 transition-colors cursor-pointer"
                      onClick={() => setSelectedReport(report)}
                    >
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center">
                          <div className="w-10 h-10 bg-red-400/20 rounded-full flex items-center justify-center">
                            <CategoryIcon className="w-5 h-5 text-red-400" />
                          </div>
                          <div className="ml-4">
                            <div className="text-sm font-medium text-white">
                              #{report.id}
                            </div>
                            <div className="text-sm text-gray-400">
                              {report.reason}
                            </div>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className="inline-flex px-2 py-1 text-xs font-semibold rounded-full bg-gray-400/20 text-gray-400 border border-gray-400/30">
                          {report.category}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-300">
                        {report.reporter}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-300">
                        {report.reportedUser}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span
                          className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full border ${getPriorityColor(
                            report.priority
                          )}`}
                        >
                          {report.priority}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span
                          className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full border ${getStatusColor(
                            report.status
                          )}`}
                        >
                          {report.status}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-300">
                        {report.date}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                        <div className="flex items-center gap-2">
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              handleStatusChange(report.id, "resolved");
                            }}
                            className="p-1 text-green-400 hover:text-green-300 transition-colors"
                            title="Resolve"
                          >
                            <Check className="w-4 h-4" />
                          </button>
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              setSelectedReport(report);
                            }}
                            className="p-1 text-blue-400 hover:text-blue-300 transition-colors"
                            title="View Details"
                          >
                            <Eye className="w-4 h-4" />
                          </button>
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              handleStatusChange(report.id, "in-progress");
                            }}
                            className="p-1 text-yellow-400 hover:text-yellow-300 transition-colors"
                            title="Mark In Progress"
                          >
                            <Clock className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Report Detail Modal */}
      {selectedReport && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-gray-900 rounded-2xl border border-white/10 max-w-4xl w-full max-h-[80vh] overflow-y-auto">
            <div className="p-6 border-b border-white/10">
              <div className="flex items-center justify-between">
                <h3 className="text-xl font-bold text-white flex items-center gap-2">
                  <AlertTriangle className="w-5 h-5 text-red-400" />
                  Report #{selectedReport.id}
                </h3>
                <button
                  onClick={() => setSelectedReport(null)}
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>
            <div className="p-6 space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div>
                    <label className="text-gray-400 text-sm">Reporter</label>
                    <p className="text-white font-medium">
                      {selectedReport.reporter}
                    </p>
                  </div>
                  <div>
                    <label className="text-gray-400 text-sm">
                      Reported User
                    </label>
                    <p className="text-white font-medium">
                      {selectedReport.reportedUser}
                    </p>
                  </div>
                  <div>
                    <label className="text-gray-400 text-sm">Category</label>
                    <span className="inline-flex px-2 py-1 text-xs font-semibold rounded-full bg-gray-400/20 text-gray-400 border border-gray-400/30">
                      {selectedReport.category}
                    </span>
                  </div>
                  <div>
                    <label className="text-gray-400 text-sm">Reason</label>
                    <p className="text-white">{selectedReport.reason}</p>
                  </div>
                </div>
                <div className="space-y-4">
                  <div>
                    <label className="text-gray-400 text-sm">Priority</label>
                    <span
                      className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full border ${getPriorityColor(
                        selectedReport.priority
                      )}`}
                    >
                      {selectedReport.priority}
                    </span>
                  </div>
                  <div>
                    <label className="text-gray-400 text-sm">Status</label>
                    <span
                      className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full border ${getStatusColor(
                        selectedReport.status
                      )}`}
                    >
                      {selectedReport.status}
                    </span>
                  </div>
                  <div>
                    <label className="text-gray-400 text-sm">Date</label>
                    <p className="text-gray-300">{selectedReport.date}</p>
                  </div>
                  <div>
                    <label className="text-gray-400 text-sm">Assigned To</label>
                    <p className="text-emerald-400">
                      {selectedReport.assignedTo}
                    </p>
                  </div>
                </div>
              </div>

              <div>
                <label className="text-gray-400 text-sm">Description</label>
                <p className="text-gray-300 mt-1">
                  {selectedReport.description}
                </p>
              </div>

              {selectedReport.evidence.length > 0 && (
                <div>
                  <label className="text-gray-400 text-sm">Evidence</label>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {selectedReport.evidence.map((evidence, idx) => (
                      <div
                        key={idx}
                        className="px-3 py-2 bg-white/10 rounded-lg text-sm text-gray-300 flex items-center gap-2"
                      >
                        <FileImage className="w-4 h-4" />
                        {evidence}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {selectedReport.resolution && (
                <div>
                  <label className="text-gray-400 text-sm">Resolution</label>
                  <p className="text-green-400 mt-1">
                    {selectedReport.resolution}
                  </p>
                </div>
              )}

              <div className="flex space-x-3">
                <button
                  onClick={() => {
                    handleStatusChange(selectedReport.id, "resolved");
                    setSelectedReport(null);
                  }}
                  className="flex-1 px-4 py-2 bg-green-400 text-black rounded-lg hover:bg-green-500 transition-colors font-semibold"
                >
                  Resolve Report
                </button>
                <button
                  onClick={() => {
                    handleStatusChange(selectedReport.id, "in-progress");
                    setSelectedReport(null);
                  }}
                  className="flex-1 px-4 py-2 bg-yellow-400 text-black rounded-lg hover:bg-yellow-500 transition-colors font-semibold"
                >
                  Mark In Progress
                </button>
                <button
                  onClick={() => setSelectedReport(null)}
                  className="px-4 py-2 bg-gray-400 text-white rounded-lg hover:bg-gray-500 transition-colors font-semibold"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

const PlatformSettings = () => {
  const [settings, setSettings] = useState(settingsData);
  const [activeTab, setActiveTab] = useState("general");
  const [saved, setSaved] = useState(false);

  const handleSettingChange = (section, key, value) => {
    setSettings({
      ...settings,
      [section]: {
        ...settings[section],
        [key]: value,
      },
    });
    setSaved(false);
  };

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const getTabIcon = (tabId) => {
    switch (tabId) {
      case "general":
        return Settings;
      case "fees":
        return DollarSign;
      case "security":
        return Shield;
      case "appearance":
        return Palette;
      case "notifications":
        return Bell;
      case "integrations":
        return Database;
      default:
        return Settings;
    }
  };

  return (
    <div className="space-y-6">
      {/* Enhanced Header */}
      <div className="bg-gradient-to-r from-purple-400/10 via-pink-400/10 to-indigo-400/10 rounded-2xl border border-white/10 p-6">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <h2 className="text-3xl font-bold text-white flex items-center gap-3">
              <Settings className="w-8 h-8 text-purple-400" />
              Platform Settings
            </h2>
            <p className="text-gray-300 mt-2">
              Configure platform-wide settings and preferences with advanced
              controls
            </p>
          </div>
          <div className="flex gap-3">
            <button
              onClick={handleSave}
              className={`px-6 py-2 rounded-xl transition-all duration-200 flex items-center gap-2 font-semibold ${
                saved
                  ? "bg-green-400 text-black"
                  : "bg-purple-400 text-black hover:bg-purple-500"
              }`}
            >
              {saved ? (
                <Check className="w-4 h-4" />
              ) : (
                <Settings className="w-4 h-4" />
              )}
              {saved ? "Saved!" : "Save Changes"}
            </button>
          </div>
        </div>
      </div>

      {/* Settings Tabs */}
      <div className="bg-white/5 rounded-2xl border border-white/10 overflow-hidden">
        <div className="border-b border-white/10">
          <nav className="flex space-x-8 px-6 overflow-x-auto">
            {[
              { id: "general", label: "General", icon: Settings },
              { id: "fees", label: "Fees & Pricing", icon: DollarSign },
              { id: "security", label: "Security", icon: Shield },
              { id: "appearance", label: "Appearance", icon: Palette },
              { id: "notifications", label: "Notifications", icon: Bell },
              { id: "integrations", label: "Integrations", icon: Database },
            ].map((tab) => {
              const TabIcon = getTabIcon(tab.id);
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`py-4 px-1 border-b-2 font-medium text-sm transition-colors flex items-center gap-2 whitespace-nowrap ${
                    activeTab === tab.id
                      ? "border-purple-400 text-purple-400"
                      : "border-transparent text-gray-400 hover:text-white"
                  }`}
                >
                  <TabIcon className="w-4 h-4" />
                  {tab.label}
                </button>
              );
            })}
          </nav>
        </div>

        <div className="p-6">
          {activeTab === "general" && (
            <div className="space-y-6">
              <div className="flex items-center gap-3 mb-6">
                <Settings className="w-6 h-6 text-purple-400" />
                <h3 className="text-xl font-semibold text-white">
                  General Settings
                </h3>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      Platform Name
                    </label>
                    <input
                      type="text"
                      value={settings.general.platformName}
                      onChange={(e) =>
                        handleSettingChange(
                          "general",
                          "platformName",
                          e.target.value
                        )
                      }
                      className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/20 text-white focus:outline-none focus:border-purple-400 focus:ring-2 focus:ring-purple-400/50"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      Contact Email
                    </label>
                    <input
                      type="email"
                      value={settings.general.contactEmail}
                      onChange={(e) =>
                        handleSettingChange(
                          "general",
                          "contactEmail",
                          e.target.value
                        )
                      }
                      className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/20 text-white focus:outline-none focus:border-purple-400 focus:ring-2 focus:ring-purple-400/50"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      Support Phone
                    </label>
                    <input
                      type="text"
                      value={settings.general.supportPhone}
                      onChange={(e) =>
                        handleSettingChange(
                          "general",
                          "supportPhone",
                          e.target.value
                        )
                      }
                      className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/20 text-white focus:outline-none focus:border-purple-400 focus:ring-2 focus:ring-purple-400/50"
                    />
                  </div>
                </div>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      Timezone
                    </label>
                    <select
                      value={settings.general.timezone}
                      onChange={(e) =>
                        handleSettingChange(
                          "general",
                          "timezone",
                          e.target.value
                        )
                      }
                      className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/20 text-white focus:outline-none focus:border-purple-400 focus:ring-2 focus:ring-purple-400/50"
                    >
                      <option value="UTC-5">UTC-5 (Eastern)</option>
                      <option value="UTC-6">UTC-6 (Central)</option>
                      <option value="UTC-7">UTC-7 (Mountain)</option>
                      <option value="UTC-8">UTC-8 (Pacific)</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      Currency
                    </label>
                    <select
                      value={settings.general.currency}
                      onChange={(e) =>
                        handleSettingChange(
                          "general",
                          "currency",
                          e.target.value
                        )
                      }
                      className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/20 text-white focus:outline-none focus:border-purple-400 focus:ring-2 focus:ring-purple-400/50"
                    >
                      <option value="USD">USD ($)</option>
                      <option value="EUR">EUR (€)</option>
                      <option value="GBP">GBP (£)</option>
                      <option value="CAD">CAD (C$)</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      Language
                    </label>
                    <select
                      value={settings.general.language}
                      onChange={(e) =>
                        handleSettingChange(
                          "general",
                          "language",
                          e.target.value
                        )
                      }
                      className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/20 text-white focus:outline-none focus:border-purple-400 focus:ring-2 focus:ring-purple-400/50"
                    >
                      <option value="English">English</option>
                      <option value="Spanish">Spanish</option>
                      <option value="French">French</option>
                      <option value="German">German</option>
                    </select>
                  </div>
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="flex items-center justify-between p-4 bg-white/5 rounded-xl">
                  <div>
                    <h4 className="text-white font-medium">Maintenance Mode</h4>
                    <p className="text-gray-400 text-sm">
                      Temporarily disable platform access
                    </p>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      checked={settings.general.maintenanceMode}
                      onChange={(e) =>
                        handleSettingChange(
                          "general",
                          "maintenanceMode",
                          e.target.checked
                        )
                      }
                      className="sr-only peer"
                    />
                    <div className="w-11 h-6 bg-gray-600 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-purple-400"></div>
                  </label>
                </div>
                <div className="flex items-center justify-between p-4 bg-white/5 rounded-xl">
                  <div>
                    <h4 className="text-white font-medium">
                      Registration Enabled
                    </h4>
                    <p className="text-gray-400 text-sm">
                      Allow new user registrations
                    </p>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      checked={settings.general.registrationEnabled}
                      onChange={(e) =>
                        handleSettingChange(
                          "general",
                          "registrationEnabled",
                          e.target.checked
                        )
                      }
                      className="sr-only peer"
                    />
                    <div className="w-11 h-6 bg-gray-600 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-purple-400"></div>
                  </label>
                </div>
              </div>
            </div>
          )}

          {activeTab === "fees" && (
            <div className="space-y-6">
              <div className="flex items-center gap-3 mb-6">
                <DollarSign className="w-6 h-6 text-green-400" />
                <h3 className="text-xl font-semibold text-white">
                  Fees & Pricing
                </h3>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      Platform Fee (%)
                    </label>
                    <input
                      type="number"
                      value={settings.fees.platformFee}
                      onChange={(e) =>
                        handleSettingChange(
                          "fees",
                          "platformFee",
                          parseFloat(e.target.value)
                        )
                      }
                      className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/20 text-white focus:outline-none focus:border-green-400 focus:ring-2 focus:ring-green-400/50"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      Transaction Fee (%)
                    </label>
                    <input
                      type="number"
                      value={settings.fees.transactionFee}
                      onChange={(e) =>
                        handleSettingChange(
                          "fees",
                          "transactionFee",
                          parseFloat(e.target.value)
                        )
                      }
                      className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/20 text-white focus:outline-none focus:border-green-400 focus:ring-2 focus:ring-green-400/50"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      Minimum Payout ($)
                    </label>
                    <input
                      type="number"
                      value={settings.fees.minimumPayout}
                      onChange={(e) =>
                        handleSettingChange(
                          "fees",
                          "minimumPayout",
                          parseFloat(e.target.value)
                        )
                      }
                      className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/20 text-white focus:outline-none focus:border-green-400 focus:ring-2 focus:ring-green-400/50"
                    />
                  </div>
                </div>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      Late Fee (%)
                    </label>
                    <input
                      type="number"
                      value={settings.fees.lateFee}
                      onChange={(e) =>
                        handleSettingChange(
                          "fees",
                          "lateFee",
                          parseFloat(e.target.value)
                        )
                      }
                      className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/20 text-white focus:outline-none focus:border-green-400 focus:ring-2 focus:ring-green-400/50"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      Cancellation Fee (%)
                    </label>
                    <input
                      type="number"
                      value={settings.fees.cancellationFee}
                      onChange={(e) =>
                        handleSettingChange(
                          "fees",
                          "cancellationFee",
                          parseFloat(e.target.value)
                        )
                      }
                      className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/20 text-white focus:outline-none focus:border-green-400 focus:ring-2 focus:ring-green-400/50"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      Insurance Fee (%)
                    </label>
                    <input
                      type="number"
                      value={settings.fees.insuranceFee}
                      onChange={(e) =>
                        handleSettingChange(
                          "fees",
                          "insuranceFee",
                          parseFloat(e.target.value)
                        )
                      }
                      className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/20 text-white focus:outline-none focus:border-green-400 focus:ring-2 focus:ring-green-400/50"
                    />
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === "security" && (
            <div className="space-y-6">
              <div className="flex items-center gap-3 mb-6">
                <Shield className="w-6 h-6 text-blue-400" />
                <h3 className="text-xl font-semibold text-white">
                  Security Settings
                </h3>
              </div>
              <div className="space-y-4">
                <div className="flex items-center justify-between p-4 bg-white/5 rounded-xl">
                  <div>
                    <h4 className="text-white font-medium">
                      Two-Factor Authentication
                    </h4>
                    <p className="text-gray-400 text-sm">
                      Require 2FA for all admin accounts
                    </p>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      checked={settings.security.twoFactorAuth}
                      onChange={(e) =>
                        handleSettingChange(
                          "security",
                          "twoFactorAuth",
                          e.target.checked
                        )
                      }
                      className="sr-only peer"
                    />
                    <div className="w-11 h-6 bg-gray-600 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-400"></div>
                  </label>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      Session Timeout (hours)
                    </label>
                    <input
                      type="number"
                      value={settings.security.sessionTimeout}
                      onChange={(e) =>
                        handleSettingChange(
                          "security",
                          "sessionTimeout",
                          parseInt(e.target.value)
                        )
                      }
                      className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/20 text-white focus:outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-400/50"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      Max Login Attempts
                    </label>
                    <input
                      type="number"
                      value={settings.security.maxLoginAttempts}
                      onChange={(e) =>
                        handleSettingChange(
                          "security",
                          "maxLoginAttempts",
                          parseInt(e.target.value)
                        )
                      }
                      className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/20 text-white focus:outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-400/50"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      Password Min Length
                    </label>
                    <input
                      type="number"
                      value={settings.security.passwordMinLength}
                      onChange={(e) =>
                        handleSettingChange(
                          "security",
                          "passwordMinLength",
                          parseInt(e.target.value)
                        )
                      }
                      className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/20 text-white focus:outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-400/50"
                    />
                  </div>
                  <div className="flex items-center justify-between p-4 bg-white/5 rounded-xl">
                    <div>
                      <h4 className="text-white font-medium">
                        Strong Passwords
                      </h4>
                      <p className="text-gray-400 text-sm">
                        Require complex passwords
                      </p>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input
                        type="checkbox"
                        checked={settings.security.requireStrongPasswords}
                        onChange={(e) =>
                          handleSettingChange(
                            "security",
                            "requireStrongPasswords",
                            e.target.checked
                          )
                        }
                        className="sr-only peer"
                      />
                      <div className="w-11 h-6 bg-gray-600 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-400"></div>
                    </label>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === "appearance" && (
            <div className="space-y-6">
              <div className="flex items-center gap-3 mb-6">
                <Palette className="w-6 h-6 text-pink-400" />
                <h3 className="text-xl font-semibold text-white">
                  Appearance Settings
                </h3>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      Theme
                    </label>
                    <select
                      value={settings.appearance.theme}
                      onChange={(e) =>
                        handleSettingChange(
                          "appearance",
                          "theme",
                          e.target.value
                        )
                      }
                      className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/20 text-white focus:outline-none focus:border-pink-400 focus:ring-2 focus:ring-pink-400/50"
                    >
                      <option value="dark">Dark</option>
                      <option value="light">Light</option>
                      <option value="auto">Auto</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      Primary Color
                    </label>
                    <input
                      type="color"
                      value={settings.appearance.primaryColor}
                      onChange={(e) =>
                        handleSettingChange(
                          "appearance",
                          "primaryColor",
                          e.target.value
                        )
                      }
                      className="w-full h-12 rounded-xl bg-white/10 border border-white/20 focus:outline-none focus:border-pink-400 focus:ring-2 focus:ring-pink-400/50"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      Accent Color
                    </label>
                    <input
                      type="color"
                      value={settings.appearance.accentColor}
                      onChange={(e) =>
                        handleSettingChange(
                          "appearance",
                          "accentColor",
                          e.target.value
                        )
                      }
                      className="w-full h-12 rounded-xl bg-white/10 border border-white/20 focus:outline-none focus:border-pink-400 focus:ring-2 focus:ring-pink-400/50"
                    />
                  </div>
                </div>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      Logo URL
                    </label>
                    <input
                      type="text"
                      value={settings.appearance.logoUrl}
                      onChange={(e) =>
                        handleSettingChange(
                          "appearance",
                          "logoUrl",
                          e.target.value
                        )
                      }
                      className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/20 text-white focus:outline-none focus:border-pink-400 focus:ring-2 focus:ring-pink-400/50"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      Favicon URL
                    </label>
                    <input
                      type="text"
                      value={settings.appearance.faviconUrl}
                      onChange={(e) =>
                        handleSettingChange(
                          "appearance",
                          "faviconUrl",
                          e.target.value
                        )
                      }
                      className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/20 text-white focus:outline-none focus:border-pink-400 focus:ring-2 focus:ring-pink-400/50"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      Custom CSS
                    </label>
                    <textarea
                      value={settings.appearance.customCSS}
                      onChange={(e) =>
                        handleSettingChange(
                          "appearance",
                          "customCSS",
                          e.target.value
                        )
                      }
                      rows={4}
                      className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/20 text-white focus:outline-none focus:border-pink-400 focus:ring-2 focus:ring-pink-400/50"
                      placeholder="Enter custom CSS..."
                    />
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === "notifications" && (
            <div className="space-y-6">
              <div className="flex items-center gap-3 mb-6">
                <Bell className="w-6 h-6 text-yellow-400" />
                <h3 className="text-xl font-semibold text-white">
                  Notification Settings
                </h3>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-4 bg-white/5 rounded-xl">
                    <div>
                      <h4 className="text-white font-medium">Email Alerts</h4>
                      <p className="text-gray-400 text-sm">
                        Receive email notifications
                      </p>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input
                        type="checkbox"
                        checked={settings.notifications.emailAlerts}
                        onChange={(e) =>
                          handleSettingChange(
                            "notifications",
                            "emailAlerts",
                            e.target.checked
                          )
                        }
                        className="sr-only peer"
                      />
                      <div className="w-11 h-6 bg-gray-600 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-yellow-400"></div>
                    </label>
                  </div>
                  <div className="flex items-center justify-between p-4 bg-white/5 rounded-xl">
                    <div>
                      <h4 className="text-white font-medium">SMS Alerts</h4>
                      <p className="text-gray-400 text-sm">
                        Receive SMS notifications
                      </p>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input
                        type="checkbox"
                        checked={settings.notifications.smsAlerts}
                        onChange={(e) =>
                          handleSettingChange(
                            "notifications",
                            "smsAlerts",
                            e.target.checked
                          )
                        }
                        className="sr-only peer"
                      />
                      <div className="w-11 h-6 bg-gray-600 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-yellow-400"></div>
                    </label>
                  </div>
                  <div className="flex items-center justify-between p-4 bg-white/5 rounded-xl">
                    <div>
                      <h4 className="text-white font-medium">
                        Push Notifications
                      </h4>
                      <p className="text-gray-400 text-sm">
                        Receive push notifications
                      </p>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input
                        type="checkbox"
                        checked={settings.notifications.pushNotifications}
                        onChange={(e) =>
                          handleSettingChange(
                            "notifications",
                            "pushNotifications",
                            e.target.checked
                          )
                        }
                        className="sr-only peer"
                      />
                      <div className="w-11 h-6 bg-gray-600 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-yellow-400"></div>
                    </label>
                  </div>
                </div>
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-4 bg-white/5 rounded-xl">
                    <div>
                      <h4 className="text-white font-medium">
                        Marketing Emails
                      </h4>
                      <p className="text-gray-400 text-sm">
                        Receive promotional emails
                      </p>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input
                        type="checkbox"
                        checked={settings.notifications.marketingEmails}
                        onChange={(e) =>
                          handleSettingChange(
                            "notifications",
                            "marketingEmails",
                            e.target.checked
                          )
                        }
                        className="sr-only peer"
                      />
                      <div className="w-11 h-6 bg-gray-600 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-yellow-400"></div>
                    </label>
                  </div>
                  <div className="flex items-center justify-between p-4 bg-white/5 rounded-xl">
                    <div>
                      <h4 className="text-white font-medium">System Updates</h4>
                      <p className="text-gray-400 text-sm">
                        Receive system update notifications
                      </p>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input
                        type="checkbox"
                        checked={settings.notifications.systemUpdates}
                        onChange={(e) =>
                          handleSettingChange(
                            "notifications",
                            "systemUpdates",
                            e.target.checked
                          )
                        }
                        className="sr-only peer"
                      />
                      <div className="w-11 h-6 bg-gray-600 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-yellow-400"></div>
                    </label>
                  </div>
                  <div className="flex items-center justify-between p-4 bg-white/5 rounded-xl">
                    <div>
                      <h4 className="text-white font-medium">
                        Security Alerts
                      </h4>
                      <p className="text-gray-400 text-sm">
                        Receive security notifications
                      </p>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input
                        type="checkbox"
                        checked={settings.notifications.securityAlerts}
                        onChange={(e) =>
                          handleSettingChange(
                            "notifications",
                            "securityAlerts",
                            e.target.checked
                          )
                        }
                        className="sr-only peer"
                      />
                      <div className="w-11 h-6 bg-gray-600 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-yellow-400"></div>
                    </label>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === "integrations" && (
            <div className="space-y-6">
              <div className="flex items-center gap-3 mb-6">
                <Database className="w-6 h-6 text-indigo-400" />
                <h3 className="text-xl font-semibold text-white">
                  Integration Settings
                </h3>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-4 bg-white/5 rounded-xl">
                    <div>
                      <h4 className="text-white font-medium">Stripe Payment</h4>
                      <p className="text-gray-400 text-sm">
                        Enable Stripe payment processing
                      </p>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input
                        type="checkbox"
                        checked={settings.integrations.stripeEnabled}
                        onChange={(e) =>
                          handleSettingChange(
                            "integrations",
                            "stripeEnabled",
                            e.target.checked
                          )
                        }
                        className="sr-only peer"
                      />
                      <div className="w-11 h-6 bg-gray-600 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-indigo-400"></div>
                    </label>
                  </div>
                  <div className="flex items-center justify-between p-4 bg-white/5 rounded-xl">
                    <div>
                      <h4 className="text-white font-medium">PayPal Payment</h4>
                      <p className="text-gray-400 text-sm">
                        Enable PayPal payment processing
                      </p>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input
                        type="checkbox"
                        checked={settings.integrations.paypalEnabled}
                        onChange={(e) =>
                          handleSettingChange(
                            "integrations",
                            "paypalEnabled",
                            e.target.checked
                          )
                        }
                        className="sr-only peer"
                      />
                      <div className="w-11 h-6 bg-gray-600 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-indigo-400"></div>
                    </label>
                  </div>
                  <div className="flex items-center justify-between p-4 bg-white/5 rounded-xl">
                    <div>
                      <h4 className="text-white font-medium">
                        Google Analytics
                      </h4>
                      <p className="text-gray-400 text-sm">
                        Enable Google Analytics tracking
                      </p>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input
                        type="checkbox"
                        checked={settings.integrations.googleAnalytics}
                        onChange={(e) =>
                          handleSettingChange(
                            "integrations",
                            "googleAnalytics",
                            e.target.checked
                          )
                        }
                        className="sr-only peer"
                      />
                      <div className="w-11 h-6 bg-gray-600 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-indigo-400"></div>
                    </label>
                  </div>
                </div>
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-4 bg-white/5 rounded-xl">
                    <div>
                      <h4 className="text-white font-medium">Facebook Pixel</h4>
                      <p className="text-gray-400 text-sm">
                        Enable Facebook Pixel tracking
                      </p>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input
                        type="checkbox"
                        checked={settings.integrations.facebookPixel}
                        onChange={(e) =>
                          handleSettingChange(
                            "integrations",
                            "facebookPixel",
                            e.target.checked
                          )
                        }
                        className="sr-only peer"
                      />
                      <div className="w-11 h-6 bg-gray-600 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-indigo-400"></div>
                    </label>
                  </div>
                  <div className="flex items-center justify-between p-4 bg-white/5 rounded-xl">
                    <div>
                      <h4 className="text-white font-medium">
                        Slack Integration
                      </h4>
                      <p className="text-gray-400 text-sm">
                        Enable Slack notifications
                      </p>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input
                        type="checkbox"
                        checked={settings.integrations.slackWebhook !== ""}
                        onChange={(e) =>
                          handleSettingChange(
                            "integrations",
                            "slackWebhook",
                            e.target.checked ? "webhook-url" : ""
                          )
                        }
                        className="sr-only peer"
                      />
                      <div className="w-11 h-6 bg-gray-600 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-indigo-400"></div>
                    </label>
                  </div>
                  <div className="flex items-center justify-between p-4 bg-white/5 rounded-xl">
                    <div>
                      <h4 className="text-white font-medium">
                        Zapier Integration
                      </h4>
                      <p className="text-gray-400 text-sm">
                        Enable Zapier automation
                      </p>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input
                        type="checkbox"
                        checked={settings.integrations.zapierEnabled}
                        onChange={(e) =>
                          handleSettingChange(
                            "integrations",
                            "zapierEnabled",
                            e.target.checked
                          )
                        }
                        className="sr-only peer"
                      />
                      <div className="w-11 h-6 bg-gray-600 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-indigo-400"></div>
                    </label>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export const AdminDashboard = () => {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [activeSection, setActiveSection] = useState("overview");

  const handleSectionChange = (section) => {
    setActiveSection(section);
    // Auto-hide sidebar on mobile after selection
    if (window.innerWidth < 1024) {
      setSidebarCollapsed(false);
    }
  };

  const getSectionTitle = (section) => {
    const titles = {
      overview: "Admin Dashboard",
      users: "Manage Users",
      bookings: "Manage Bookings",
      items: "Manage Items",
      payments: "Payments & Commissions",
      subscriptions: "Subscriptions",
      "collateral-approvals": "Collateral Approvals",
      reports: "Reports & Disputes",
      analytics: "Analytics & Insights",
      support: "Messages & Support",
      settings: "Platform Settings",
    };
    return titles[section] || "Admin Dashboard";
  };

  const renderContent = () => {
    switch (activeSection) {
      case "overview":
        return <AdminOverview />;
      case "users":
        return <ManageUsers />;
      case "bookings":
        return <ManageBookings />;
      case "items":
        return <ManageItems />;
      case "analytics":
        return <AnalyticsInsights />;
      case "support":
        return <MessagesSupport />;
      case "payments":
        return <PaymentsCommissions />;
      case "subscriptions":
        return <Subscriptions />;
      case "collateral-approvals":
        return <CollateralApprovals />;
      case "reports":
        return <ReportsDisputes />;
      case "settings":
        return <PlatformSettings />;
      default:
        return (
          <div className="text-center py-8 sm:py-12">
            <h3 className="text-lg sm:text-xl text-white mb-2">
              {getSectionTitle(activeSection)}
            </h3>
            <p className="text-gray-400 text-sm sm:text-base">
              This admin section is under development...
            </p>
          </div>
        );
    }
  };

  const sidebar = (
    <Sidebar
      isCollapsed={false}
      onToggle={() => setSidebarCollapsed(!sidebarCollapsed)}
      activeSection={activeSection}
      onSectionChange={handleSectionChange}
    />
  );

  const header = (
    <DashboardHeader
      onToggleSidebar={() => setSidebarCollapsed(!sidebarCollapsed)}
      title={getSectionTitle(activeSection)}
    />
  );

  return (
    <ResponsiveLayout
      sidebar={sidebar}
      header={header}
      sidebarCollapsed={sidebarCollapsed}
      onToggleSidebar={() => setSidebarCollapsed(!sidebarCollapsed)}
    >
      {renderContent()}
    </ResponsiveLayout>
  );
};
