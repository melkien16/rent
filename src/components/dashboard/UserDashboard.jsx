import React, { useState } from "react";
import { Sidebar } from "./Sidebar";
import { DashboardHeader } from "./DashboardHeader";
import { UserOverview } from "./user/UserOverview";
import {
  Package,
  Shield,
  DollarSign,
  Calendar,
  Star,
  Eye,
  Edit,
  Trash2,
  Plus,
  Check,
  X,
  AlertTriangle,
  Clock,
  User,
  MapPin,
  CreditCard,
  FileText,
  Image,
  Upload,
  Download,
  Filter,
  Search,
  MoreHorizontal,
  ChevronRight,
  ChevronLeft,
  Heart,
  MessageSquare,
  Phone,
  Mail,
  ExternalLink,
  Copy,
  Camera,
  Video,
  File,
  Folder,
  Tag,
  Hash,
  AtSign,
  Hash as HashIcon,
  Hash as HashIcon2,
  List,
  Grid,
  BarChart3,
  TrendingUp,
  TrendingDown,
  Users,
  MessageCircle,
  Bell,
  Settings,
  Lock,
  Globe,
  Palette,
  Languages,
  Flag,
  Zap,
  Target,
  Activity,
  PieChart,
  Monitor,
  Smartphone,
  Tablet,
  Wifi,
  WifiOff,
  Volume2,
  VolumeX,
  Sun,
  Moon,
  Database,
  Server,
  Key,
  Fingerprint,
  Monitor as MonitorIcon,
  Smartphone as SmartphoneIcon,
  Tablet as TabletIcon,
  Wifi as WifiIcon,
  WifiOff as WifiOffIcon,
  Volume2 as Volume2Icon,
  VolumeX as VolumeXIcon,
  Sun as SunIcon,
  Moon as MoonIcon,
  Palette as PaletteIcon,
  Languages as LanguagesIcon,
  Flag as FlagIcon,
  Zap as ZapIcon,
  Target as TargetIcon,
  Activity as ActivityIcon,
  PieChart as PieChartIcon,
  Monitor as MonitorIcon2,
  Smartphone as SmartphoneIcon2,
  Tablet as TabletIcon2,
  Wifi as WifiIcon2,
  WifiOff as WifiOffIcon2,
  Volume2 as Volume2Icon2,
  VolumeX as VolumeXIcon2,
  Sun as SunIcon2,
  Moon as MoonIcon2,
  Palette as PaletteIcon2,
  Languages as LanguagesIcon2,
  Flag as FlagIcon2,
  Zap as ZapIcon2,
  Target as TargetIcon2,
  Activity as ActivityIcon2,
  PieChart as PieChartIcon2,
  Monitor as MonitorIcon3,
  Smartphone as SmartphoneIcon3,
  Tablet as TabletIcon3,
  Wifi as WifiIcon3,
  WifiOff as WifiOffIcon3,
  Volume2 as Volume2Icon3,
  VolumeX as VolumeXIcon3,
  Sun as SunIcon3,
  Moon as MoonIcon3,
  Palette as PaletteIcon3,
  Languages as LanguagesIcon3,
  Flag as FlagIcon3,
  Zap as ZapIcon3,
  Target as TargetIcon3,
  Activity as ActivityIcon3,
  PieChart as PieChartIcon3,
  Monitor as MonitorIcon4,
  Smartphone as SmartphoneIcon4,
  Tablet as TabletIcon4,
  Wifi as WifiIcon4,
  WifiOff as WifiOffIcon4,
  Volume2 as Volume2Icon4,
  VolumeX as VolumeXIcon4,
  Sun as SunIcon4,
  Moon as MoonIcon4,
  Palette as PaletteIcon4,
  Languages as LanguagesIcon4,
  Flag as FlagIcon4,
  Zap as ZapIcon4,
  Target as TargetIcon4,
  Activity as ActivityIcon4,
  PieChart as PieChartIcon4,
  Monitor as MonitorIcon5,
  Smartphone as SmartphoneIcon5,
  Tablet as TabletIcon5,
  Wifi as WifiIcon5,
  WifiOff as WifiOffIcon5,
  Volume2 as Volume2Icon5,
  VolumeX as VolumeXIcon5,
  Sun as SunIcon5,
  Moon as MoonIcon5,
  Palette as PaletteIcon5,
  Languages as LanguagesIcon5,
  Flag as FlagIcon5,
  Zap as ZapIcon5,
  Target as TargetIcon5,
  Activity as ActivityIcon5,
  PieChart as PieChartIcon5,
  Monitor as MonitorIcon6,
  Smartphone as SmartphoneIcon6,
  Tablet as TabletIcon6,
  Wifi as WifiIcon6,
  WifiOff as WifiOffIcon6,
  Volume2 as Volume2Icon6,
  VolumeX as VolumeXIcon6,
  Sun as SunIcon6,
  Moon as MoonIcon6,
  Palette as PaletteIcon6,
  Languages as LanguagesIcon6,
  Flag as FlagIcon6,
  Zap as ZapIcon6,
  Target as TargetIcon6,
  Activity as ActivityIcon6,
  PieChart as PieChartIcon6,
  Monitor as MonitorIcon7,
  Smartphone as SmartphoneIcon7,
  Tablet as TabletIcon7,
  Wifi as WifiIcon7,
  WifiOff as WifiOffIcon7,
  Volume2 as Volume2Icon7,
  VolumeX as VolumeXIcon7,
  Sun as SunIcon7,
  Moon as MoonIcon7,
  Palette as PaletteIcon7,
  Languages as LanguagesIcon7,
  Flag as FlagIcon7,
  Zap as ZapIcon7,
  Target as TargetIcon7,
  Activity as ActivityIcon7,
  PieChart as PieChartIcon7,
  Monitor as MonitorIcon8,
  Smartphone as SmartphoneIcon8,
  Tablet as TabletIcon8,
  Wifi as WifiIcon8,
  WifiOff as WifiOffIcon8,
  Volume2 as Volume2Icon8,
  VolumeX as VolumeXIcon8,
  Sun as SunIcon8,
  Moon as MoonIcon8,
  Palette as PaletteIcon8,
  Languages as LanguagesIcon8,
  Flag as FlagIcon8,
  Zap as ZapIcon8,
  Target as TargetIcon8,
  Activity as ActivityIcon8,
  PieChart as PieChartIcon8,
  Monitor as MonitorIcon9,
  Smartphone as SmartphoneIcon9,
  Tablet as TabletIcon9,
  Wifi as WifiIcon9,
  WifiOff as WifiOffIcon9,
  Volume2 as Volume2Icon9,
  VolumeX as VolumeXIcon9,
  Sun as SunIcon9,
  Moon as MoonIcon9,
  Palette as PaletteIcon9,
  Languages as LanguagesIcon9,
  Flag as FlagIcon9,
  Zap as ZapIcon9,
  Target as TargetIcon9,
  Activity as ActivityIcon9,
  PieChart as PieChartIcon9,
  Monitor as MonitorIcon10,
  Smartphone as SmartphoneIcon10,
  Tablet as TabletIcon10,
  Wifi as WifiIcon10,
  WifiOff as WifiOffIcon10,
  Volume2 as Volume2Icon10,
  VolumeX as VolumeXIcon10,
  Sun as SunIcon10,
  Moon as MoonIcon10,
  Palette as PaletteIcon10,
  Languages as LanguagesIcon10,
  Flag as FlagIcon10,
  Zap as ZapIcon10,
  Target as TargetIcon10,
  Activity as ActivityIcon10,
  PieChart as PieChartIcon10,
  Wallet as Wallet,
  Crown,
  Send,
  HelpCircle,
  AlertCircle,
  CheckCircle,
  Paperclip,
  Save,
} from "lucide-react";

// Mock data for user dashboard
export const mockRentals = {
  active: [
    {
      id: "rental1",
      item: {
        id: "item1",
        title: "Professional Camera",
        image: "/images/camera.jpg",
        category: "Electronics",
        description:
          "High-quality professional camera for events and photography",
      },
      renter: {
        id: "user2",
        name: "Jane Smith",
        avatar: "https://i.pravatar.cc/150?img=3",
        email: "jane@example.com",
        phone: "+1 234 567 890",
      },
      startDate: "2024-03-15",
      endDate: "2024-03-20",
      totalPrice: 250,
      status: "active",
      paymentStatus: "completed",
      deposit: 200,
      depositStatus: "held",
      location: "New York, NY",
      pickupTime: "2024-03-15 10:00 AM",
      returnTime: "2024-03-20 6:00 PM",
    },
    {
      id: "rental2",
      item: {
        id: "item2",
        title: "DJI Drone",
        image: "/images/drone.jpg",
        category: "Electronics",
        description:
          "Professional drone for aerial photography and videography",
      },
      renter: {
        id: "user1",
        name: "John Doe",
        avatar: "https://i.pravatar.cc/150?img=2",
        email: "john@example.com",
        phone: "+1 234 567 891",
      },
      startDate: "2024-03-18",
      endDate: "2024-03-22",
      totalPrice: 300,
      status: "active",
      paymentStatus: "completed",
      deposit: 300,
      depositStatus: "held",
      location: "Los Angeles, CA",
      pickupTime: "2024-03-18 2:00 PM",
      returnTime: "2024-03-22 8:00 PM",
    },
  ],
  pending: [
    {
      id: "rental3",
      item: {
        id: "item3",
        title: "Camping Tent",
        image: "/images/tent.jpg",
        category: "Outdoor",
        description: "Spacious 4-person camping tent with weather protection",
      },
      renter: {
        id: "user2",
        name: "Jane Smith",
        avatar: "https://i.pravatar.cc/150?img=3",
        email: "jane@example.com",
        phone: "+1 234 567 890",
      },
      startDate: "2024-03-25",
      endDate: "2024-03-28",
      totalPrice: 75,
      status: "pending",
      paymentStatus: "pending",
      deposit: 100,
      depositStatus: "pending",
      location: "Seattle, WA",
      pickupTime: "2024-03-25 9:00 AM",
      returnTime: "2024-03-28 5:00 PM",
    },
  ],
  completed: [
    {
      id: "rental4",
      item: {
        id: "item4",
        title: "Mountain Bike",
        image: "/images/bike.jpg",
        category: "Sports",
        description: "High-performance mountain bike for trail riding",
      },
      renter: {
        id: "user1",
        name: "John Doe",
        avatar: "https://i.pravatar.cc/150?img=2",
        email: "john@example.com",
        phone: "+1 234 567 891",
      },
      startDate: "2024-03-01",
      endDate: "2024-03-05",
      totalPrice: 160,
      status: "completed",
      paymentStatus: "completed",
      deposit: 250,
      depositStatus: "returned",
      rating: 5,
      review: "Great bike, perfect condition!",
      location: "Denver, CO",
      pickupTime: "2024-03-01 8:00 AM",
      returnTime: "2024-03-05 6:00 PM",
    },
  ],
};

// Mock data for user listings
export const mockListings = [
  {
    id: "listing1",
    title: "Professional Camera",
    category: "Electronics",
    description: "High-quality professional camera for events and photography",
    price: 50,
    priceUnit: "day",
    images: ["/images/camera.jpg", "/images/camera2.jpg"],
    status: "active",
    views: 245,
    inquiries: 12,
    bookings: 8,
    rating: 4.8,
    reviews: 15,
    location: "New York, NY",
    availability: "Now",
    createdAt: "2024-01-15",
    tags: ["Professional", "Events", "Photography"],
  },
  {
    id: "listing2",
    title: "DJI Drone",
    category: "Electronics",
    description: "Professional drone for aerial photography and videography",
    price: 75,
    priceUnit: "day",
    images: ["/images/drone.jpg", "/images/drone2.jpg"],
    status: "active",
    views: 189,
    inquiries: 8,
    bookings: 5,
    rating: 4.9,
    reviews: 12,
    location: "Los Angeles, CA",
    availability: "Now",
    createdAt: "2024-01-20",
    tags: ["Aerial", "Photography", "Videography"],
  },
  {
    id: "listing3",
    title: "Camping Tent",
    category: "Outdoor",
    description: "Spacious 4-person camping tent with weather protection",
    price: 25,
    priceUnit: "day",
    images: ["/images/tent.jpg"],
    status: "inactive",
    views: 156,
    inquiries: 6,
    bookings: 3,
    rating: 4.6,
    reviews: 8,
    location: "Seattle, WA",
    availability: "Unavailable",
    createdAt: "2024-01-10",
    tags: ["Camping", "Outdoor", "4-Person"],
  },
];

// Mock data for user collaterals
export const mockCollaterals = [
  {
    id: "collateral1",
    type: "Equipment",
    title: "Professional Camera",
    description: "Canon EOS R5 with multiple lenses",
    value: 3500,
    status: "approved",
    submittedDate: "2024-02-15",
    approvedDate: "2024-02-16",
    images: ["camera1.jpg", "camera2.jpg"],
    documents: ["receipt.pdf", "warranty.pdf"],
    verificationStatus: "verified",
    riskScore: "low",
    category: "Electronics",
  },
  {
    id: "collateral2",
    type: "Document",
    title: "Government ID",
    description: "Driver's license for identity verification",
    value: 0,
    status: "approved",
    submittedDate: "2024-02-10",
    approvedDate: "2024-02-11",
    images: ["id_front.jpg", "id_back.jpg"],
    documents: [],
    verificationStatus: "verified",
    riskScore: "low",
    category: "Identity",
  },
  {
    id: "collateral3",
    type: "Financial",
    title: "Security Deposit",
    description: "Cash security deposit for high-value rentals",
    value: 500,
    status: "pending",
    submittedDate: "2024-02-20",
    approvedDate: null,
    images: [],
    documents: ["bank_statement.pdf"],
    verificationStatus: "pending",
    riskScore: "low",
    category: "Financial",
  },
];

// Mock data for earnings and wallet
const mockEarningsData = {
  totalEarnings: 2847.5,
  thisMonth: 685.0,
  lastMonth: 892.5,
  pendingPayouts: 342.0,
  totalRentals: 24,
  averagePerRental: 118.65,
  monthlyGrowth: 12.5,
  topEarningItems: [
    { name: 'MacBook Pro 16"', earnings: 420.0, rentals: 7 },
    { name: "DJI Drone", earnings: 380.0, rentals: 5 },
    { name: "Professional Camera", earnings: 320.0, rentals: 4 },
    { name: "Mountain Bike", earnings: 280.0, rentals: 6 },
  ],
  recentTransactions: [
    {
      id: 1,
      item: 'MacBook Pro 16"',
      amount: 120.0,
      date: "2024-03-20",
      status: "completed",
      renter: "John Doe",
    },
    {
      id: 2,
      item: "DJI Drone",
      amount: 75.0,
      date: "2024-03-19",
      status: "completed",
      renter: "Jane Smith",
    },
    {
      id: 3,
      item: "Professional Camera",
      amount: 80.0,
      date: "2024-03-18",
      status: "pending",
      renter: "Mike Johnson",
    },
    {
      id: 4,
      item: "Mountain Bike",
      amount: 45.0,
      date: "2024-03-17",
      status: "completed",
      renter: "Sarah Wilson",
    },
    {
      id: 5,
      item: "Camping Tent",
      amount: 35.0,
      date: "2024-03-16",
      status: "completed",
      renter: "Alex Brown",
    },
  ],
  monthlyData: [
    { month: "Jan", earnings: 650, rentals: 8 },
    { month: "Feb", earnings: 720, rentals: 9 },
    { month: "Mar", earnings: 685, rentals: 7 },
    { month: "Apr", earnings: 892, rentals: 12 },
    { month: "May", earnings: 784, rentals: 10 },
    { month: "Jun", earnings: 920, rentals: 11 },
  ],
};

const mockWalletData = {
  balance: 1247.5,
  availableBalance: 905.5,
  pendingBalance: 342.0,
  totalDeposits: 2500.0,
  totalWithdrawals: 1252.5,
  securityDeposits: 800.0,
  recentTransactions: [
    {
      id: 1,
      type: "earning",
      amount: 120.0,
      description: "MacBook Pro rental",
      date: "2024-03-20",
      status: "completed",
    },
    {
      id: 2,
      type: "withdrawal",
      amount: -200.0,
      description: "Bank transfer",
      date: "2024-03-18",
      status: "completed",
    },
    {
      id: 3,
      type: "deposit",
      amount: 500.0,
      description: "Security deposit",
      date: "2024-03-15",
      status: "completed",
    },
    {
      id: 4,
      type: "earning",
      amount: 75.0,
      description: "DJI Drone rental",
      date: "2024-03-14",
      status: "completed",
    },
    {
      id: 5,
      type: "fee",
      amount: -15.0,
      description: "Platform fee",
      date: "2024-03-13",
      status: "completed",
    },
  ],
  paymentMethods: [
    {
      id: 1,
      type: "bank",
      name: "Chase Bank",
      account: "****1234",
      isDefault: true,
    },
    {
      id: 2,
      type: "card",
      name: "Visa",
      account: "****5678",
      isDefault: false,
    },
  ],
};

// MyRentals Component
const MyRentals = () => {
  const [activeTab, setActiveTab] = useState("active");
  const [selectedRental, setSelectedRental] = useState(null);
  const [viewMode, setViewMode] = useState("grid");

  const getStatusColor = (status) => {
    switch (status) {
      case "active":
        return "bg-green-400/20 text-green-400 border-green-400/30";
      case "pending":
        return "bg-yellow-400/20 text-yellow-400 border-yellow-400/30";
      case "completed":
        return "bg-blue-400/20 text-blue-400 border-blue-400/30";
      default:
        return "bg-gray-400/20 text-gray-400 border-gray-400/30";
    }
  };

  const getPaymentStatusColor = (status) => {
    switch (status) {
      case "completed":
        return "bg-green-400/20 text-green-400 border-green-400/30";
      case "pending":
        return "bg-yellow-400/20 text-yellow-400 border-yellow-400/30";
      default:
        return "bg-gray-400/20 text-gray-400 border-gray-400/30";
    }
  };

  const getDepositStatusColor = (status) => {
    switch (status) {
      case "held":
        return "bg-blue-400/20 text-blue-400 border-blue-400/30";
      case "returned":
        return "bg-green-400/20 text-green-400 border-green-400/30";
      case "pending":
        return "bg-yellow-400/20 text-yellow-400 border-yellow-400/30";
      default:
        return "bg-gray-400/20 text-gray-400 border-gray-400/30";
    }
  };

  const currentRentals = mockRentals[activeTab] || [];

  return (
    <div className="space-y-6">
      {/* Enhanced Header */}
      <div className="bg-gradient-to-r from-blue-400/10 via-purple-400/10 to-emerald-400/10 rounded-2xl border border-white/10 p-6">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <h2 className="text-3xl font-bold text-white flex items-center gap-3">
              <Package className="w-8 h-8 text-blue-400" />
              My Rentals
            </h2>
            <p className="text-gray-300 mt-2">
              Manage your active, pending, and completed rentals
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
                <Grid className="w-5 h-5" />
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
            <button className="px-6 py-2 bg-blue-400 text-black rounded-xl hover:bg-blue-500 transition-all duration-200 flex items-center gap-2 font-semibold">
              <Download className="w-4 h-4" />
              Export
            </button>
          </div>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-gradient-to-br from-green-400/20 to-green-600/20 rounded-2xl border border-green-400/30 p-6 hover:scale-105 transition-all duration-300">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-green-400 text-sm font-medium">
                Active Rentals
              </p>
              <p className="text-3xl font-bold text-white">
                {mockRentals.active.length}
              </p>
              <p className="text-green-400 text-sm flex items-center gap-1">
                <TrendingUp className="w-4 h-4" />
                Currently renting
              </p>
            </div>
            <div className="w-12 h-12 bg-green-400/20 rounded-xl flex items-center justify-center">
              <Package className="w-6 h-6 text-green-400" />
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-br from-yellow-400/20 to-yellow-600/20 rounded-2xl border border-yellow-400/30 p-6 hover:scale-105 transition-all duration-300">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-yellow-400 text-sm font-medium">
                Pending Rentals
              </p>
              <p className="text-3xl font-bold text-white">
                {mockRentals.pending.length}
              </p>
              <p className="text-yellow-400 text-sm flex items-center gap-1">
                <Clock className="w-4 h-4" />
                Awaiting approval
              </p>
            </div>
            <div className="w-12 h-12 bg-yellow-400/20 rounded-xl flex items-center justify-center">
              <Clock className="w-6 h-6 text-yellow-400" />
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-br from-blue-400/20 to-blue-600/20 rounded-2xl border border-blue-400/30 p-6 hover:scale-105 transition-all duration-300">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-blue-400 text-sm font-medium">Completed</p>
              <p className="text-3xl font-bold text-white">
                {mockRentals.completed.length}
              </p>
              <p className="text-blue-400 text-sm flex items-center gap-1">
                <Check className="w-4 h-4" />
                Past rentals
              </p>
            </div>
            <div className="w-12 h-12 bg-blue-400/20 rounded-xl flex items-center justify-center">
              <Check className="w-6 h-6 text-blue-400" />
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-br from-purple-400/20 to-purple-600/20 rounded-2xl border border-purple-400/30 p-6 hover:scale-105 transition-all duration-300">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-purple-400 text-sm font-medium">
                Total Earnings
              </p>
              <p className="text-3xl font-bold text-white">$685</p>
              <p className="text-purple-400 text-sm flex items-center gap-1">
                <DollarSign className="w-4 h-4" />
                This month
              </p>
            </div>
            <div className="w-12 h-12 bg-purple-400/20 rounded-xl flex items-center justify-center">
              <DollarSign className="w-6 h-6 text-purple-400" />
            </div>
          </div>
        </div>
      </div>

      {/* Tab Navigation */}
      <div className="bg-white/5 rounded-2xl border border-white/10 overflow-hidden">
        <div className="border-b border-white/10">
          <nav className="flex space-x-8 px-6 overflow-x-auto">
            {[
              {
                id: "active",
                label: "Active",
                count: mockRentals.active.length,
              },
              {
                id: "pending",
                label: "Pending",
                count: mockRentals.pending.length,
              },
              {
                id: "completed",
                label: "Completed",
                count: mockRentals.completed.length,
              },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`py-4 px-1 border-b-2 font-medium text-sm transition-colors flex items-center gap-2 whitespace-nowrap ${
                  activeTab === tab.id
                    ? "border-blue-400 text-blue-400"
                    : "border-transparent text-gray-400 hover:text-white"
                }`}
              >
                {tab.label}
                <span
                  className={`px-2 py-1 rounded-full text-xs font-medium ${
                    activeTab === tab.id
                      ? "bg-blue-400/20 text-blue-400"
                      : "bg-gray-400/20 text-gray-400"
                  }`}
                >
                  {tab.count}
                </span>
              </button>
            ))}
          </nav>
        </div>

        <div className="p-6">
          {viewMode === "grid" ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {currentRentals.map((rental) => (
                <div
                  key={rental.id}
                  className="bg-white/5 rounded-2xl border border-white/10 p-6 hover:border-blue-400/30 transition-all duration-300 cursor-pointer group"
                  onClick={() => setSelectedRental(rental)}
                >
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 bg-blue-400/20 rounded-xl flex items-center justify-center">
                        <Package className="w-6 h-6 text-blue-400" />
                      </div>
                      <div>
                        <h3 className="text-white font-semibold">
                          {rental.item.title}
                        </h3>
                        <span className="text-gray-400 text-sm">
                          {rental.item.category}
                        </span>
                      </div>
                    </div>
                    <span
                      className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full border ${getStatusColor(
                        rental.status
                      )}`}
                    >
                      {rental.status}
                    </span>
                  </div>

                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="text-gray-400 text-sm">Renter</span>
                      <span className="text-white text-sm">
                        {rental.renter.name}
                      </span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-gray-400 text-sm">Total Price</span>
                      <span className="text-white font-semibold">
                        ${rental.totalPrice}
                      </span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-gray-400 text-sm">Deposit</span>
                      <span className="text-emerald-400 text-sm">
                        ${rental.deposit}
                      </span>
                    </div>
                  </div>

                  <div className="mt-4 pt-4 border-t border-white/10">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-400">Duration</span>
                      <span className="text-blue-400">
                        {rental.startDate} - {rental.endDate}
                      </span>
                    </div>
                    <div className="mt-2 flex flex-wrap gap-1">
                      <span
                        className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full border ${getPaymentStatusColor(
                          rental.paymentStatus
                        )}`}
                      >
                        {rental.paymentStatus}
                      </span>
                      <span
                        className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full border ${getDepositStatusColor(
                          rental.depositStatus
                        )}`}
                      >
                        {rental.depositStatus}
                      </span>
                    </div>
                  </div>

                  <div className="mt-4 flex gap-2">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelectedRental(rental);
                      }}
                      className="flex-1 px-3 py-2 bg-blue-400 text-black rounded-lg hover:bg-blue-500 transition-colors text-sm font-medium"
                    >
                      View Details
                    </button>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        // Handle contact renter
                      }}
                      className="flex-1 px-3 py-2 bg-emerald-400 text-black rounded-lg hover:bg-emerald-500 transition-colors text-sm font-medium"
                    >
                      Contact
                    </button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="space-y-4">
              {currentRentals.map((rental) => (
                <div
                  key={rental.id}
                  className="bg-white/5 rounded-2xl border border-white/10 p-6 hover:border-blue-400/30 transition-all duration-300 cursor-pointer group"
                  onClick={() => setSelectedRental(rental)}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="w-16 h-16 bg-blue-400/20 rounded-xl flex items-center justify-center">
                        <Package className="w-8 h-8 text-blue-400" />
                      </div>
                      <div className="flex-1">
                        <h3 className="text-white font-semibold text-lg">
                          {rental.item.title}
                        </h3>
                        <p className="text-gray-400 text-sm">
                          {rental.item.description}
                        </p>
                        <div className="flex items-center gap-4 mt-2">
                          <span className="text-gray-400 text-sm">
                            Renter: {rental.renter.name}
                          </span>
                          <span className="text-gray-400 text-sm">
                            Location: {rental.location}
                          </span>
                        </div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-white font-semibold text-lg">
                        ${rental.totalPrice}
                      </div>
                      <span
                        className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full border ${getStatusColor(
                          rental.status
                        )}`}
                      >
                        {rental.status}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Rental Detail Modal */}
      {selectedRental && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-gray-900 rounded-2xl border border-white/10 max-w-4xl w-full max-h-[80vh] overflow-y-auto">
            <div className="p-6 border-b border-white/10">
              <div className="flex items-center justify-between">
                <h3 className="text-xl font-bold text-white flex items-center gap-2">
                  <Package className="w-5 h-5 text-blue-400" />
                  Rental Details - {selectedRental.item.title}
                </h3>
                <button
                  onClick={() => setSelectedRental(null)}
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
                    <label className="text-gray-400 text-sm">Item</label>
                    <p className="text-white font-medium">
                      {selectedRental.item.title}
                    </p>
                    <p className="text-gray-300 text-sm">
                      {selectedRental.item.description}
                    </p>
                  </div>
                  <div>
                    <label className="text-gray-400 text-sm">Renter</label>
                    <div className="flex items-center gap-3">
                      <img
                        src={selectedRental.renter.avatar}
                        alt={selectedRental.renter.name}
                        className="w-10 h-10 rounded-full"
                      />
                      <div>
                        <p className="text-white font-medium">
                          {selectedRental.renter.name}
                        </p>
                        <p className="text-gray-400 text-sm">
                          {selectedRental.renter.email}
                        </p>
                      </div>
                    </div>
                  </div>
                  <div>
                    <label className="text-gray-400 text-sm">Location</label>
                    <p className="text-white">{selectedRental.location}</p>
                  </div>
                </div>
                <div className="space-y-4">
                  <div>
                    <label className="text-gray-400 text-sm">
                      Rental Period
                    </label>
                    <p className="text-white">
                      {selectedRental.startDate} - {selectedRental.endDate}
                    </p>
                  </div>
                  <div>
                    <label className="text-gray-400 text-sm">Total Price</label>
                    <p className="text-white font-semibold text-lg">
                      ${selectedRental.totalPrice}
                    </p>
                  </div>
                  <div>
                    <label className="text-gray-400 text-sm">Deposit</label>
                    <p className="text-emerald-400 font-semibold">
                      ${selectedRental.deposit}
                    </p>
                  </div>
                  <div>
                    <label className="text-gray-400 text-sm">Status</label>
                    <span
                      className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full border ${getStatusColor(
                        selectedRental.status
                      )}`}
                    >
                      {selectedRental.status}
                    </span>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="text-gray-400 text-sm">Pickup Time</label>
                  <p className="text-white">{selectedRental.pickupTime}</p>
                </div>
                <div>
                  <label className="text-gray-400 text-sm">Return Time</label>
                  <p className="text-white">{selectedRental.returnTime}</p>
                </div>
              </div>

              {selectedRental.rating && (
                <div>
                  <label className="text-gray-400 text-sm">Review</label>
                  <div className="flex items-center gap-2 mb-2">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`w-4 h-4 ${
                          i < selectedRental.rating
                            ? "text-yellow-400 fill-current"
                            : "text-gray-600"
                        }`}
                      />
                    ))}
                    <span className="text-white ml-2">
                      {selectedRental.rating}/5
                    </span>
                  </div>
                  <p className="text-gray-300">{selectedRental.review}</p>
                </div>
              )}

              <div className="flex space-x-3">
                <button className="flex-1 px-4 py-2 bg-blue-400 text-black rounded-lg hover:bg-blue-500 transition-colors font-semibold">
                  Contact Renter
                </button>
                <button className="flex-1 px-4 py-2 bg-emerald-400 text-black rounded-lg hover:bg-emerald-500 transition-colors font-semibold">
                  View Item Details
                </button>
                <button
                  onClick={() => setSelectedRental(null)}
                  className="px-4 py-2 bg-gray-400 text-white rounded-lg hover:bg-gray-500 transition-colors font-semibold"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

// MyListings Component
const MyListings = () => {
  const [selectedListing, setSelectedListing] = useState(null);
  const [viewMode, setViewMode] = useState("grid");
  const [filter, setFilter] = useState("all");

  const filteredListings = mockListings.filter(
    (listing) => filter === "all" || listing.status === filter
  );

  const getStatusColor = (status) => {
    switch (status) {
      case "active":
        return "bg-green-400/20 text-green-400 border-green-400/30";
      case "inactive":
        return "bg-gray-400/20 text-gray-400 border-gray-400/30";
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
              <Package className="w-8 h-8 text-emerald-400" />
              My Listings
            </h2>
            <p className="text-gray-300 mt-2">
              Manage your rental listings and track their performance
            </p>
          </div>
          <div className="flex gap-3">
            <div className="hidden md:flex bg-white/10 rounded-xl p-1">
              <button
                onClick={() => setViewMode("grid")}
                className={`p-2 rounded-lg transition-all ${
                  viewMode === "grid"
                    ? "bg-emerald-400 text-black"
                    : "text-gray-400 hover:text-white"
                }`}
              >
                <Grid className="w-5 h-5" />
              </button>
              <button
                onClick={() => setViewMode("list")}
                className={`p-2 rounded-lg transition-all ${
                  viewMode === "list"
                    ? "bg-emerald-400 text-black"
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
              <option value="all">All Listings</option>
              <option value="active">Active</option>
              <option value="inactive">Inactive</option>
            </select>
            <button className="px-6 py-2 bg-emerald-400 text-black rounded-xl hover:bg-emerald-500 transition-all duration-200 flex items-center gap-2 font-semibold">
              <Plus className="w-4 h-4" />
              Add Listing
            </button>
          </div>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-gradient-to-br from-emerald-400/20 to-emerald-600/20 rounded-2xl border border-emerald-400/30 p-6 hover:scale-105 transition-all duration-300">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-emerald-400 text-sm font-medium">
                Total Listings
              </p>
              <p className="text-3xl font-bold text-white">
                {mockListings.length}
              </p>
              <p className="text-emerald-400 text-sm flex items-center gap-1">
                <Package className="w-4 h-4" />
                Your items
              </p>
            </div>
            <div className="w-12 h-12 bg-emerald-400/20 rounded-xl flex items-center justify-center">
              <Package className="w-6 h-6 text-emerald-400" />
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-br from-green-400/20 to-green-600/20 rounded-2xl border border-green-400/30 p-6 hover:scale-105 transition-all duration-300">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-green-400 text-sm font-medium">
                Active Listings
              </p>
              <p className="text-3xl font-bold text-white">
                {mockListings.filter((l) => l.status === "active").length}
              </p>
              <p className="text-green-400 text-sm flex items-center gap-1">
                <TrendingUp className="w-4 h-4" />
                Available for rent
              </p>
            </div>
            <div className="w-12 h-12 bg-green-400/20 rounded-xl flex items-center justify-center">
              <TrendingUp className="w-6 h-6 text-green-400" />
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-br from-blue-400/20 to-blue-600/20 rounded-2xl border border-blue-400/30 p-6 hover:scale-105 transition-all duration-300">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-blue-400 text-sm font-medium">Total Views</p>
              <p className="text-3xl font-bold text-white">
                {mockListings.reduce((sum, l) => sum + l.views, 0)}
              </p>
              <p className="text-blue-400 text-sm flex items-center gap-1">
                <Eye className="w-4 h-4" />
                This month
              </p>
            </div>
            <div className="w-12 h-12 bg-blue-400/20 rounded-xl flex items-center justify-center">
              <Eye className="w-6 h-6 text-blue-400" />
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-br from-purple-400/20 to-purple-600/20 rounded-2xl border border-purple-400/30 p-6 hover:scale-105 transition-all duration-300">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-purple-400 text-sm font-medium">
                Total Bookings
              </p>
              <p className="text-3xl font-bold text-white">
                {mockListings.reduce((sum, l) => sum + l.bookings, 0)}
              </p>
              <p className="text-purple-400 text-sm flex items-center gap-1">
                <Calendar className="w-4 h-4" />
                Successful rentals
              </p>
            </div>
            <div className="w-12 h-12 bg-purple-400/20 rounded-xl flex items-center justify-center">
              <Calendar className="w-6 h-6 text-purple-400" />
            </div>
          </div>
        </div>
      </div>

      {/* Listings Grid/List View */}
      <div className="bg-white/5 rounded-2xl border border-white/10 overflow-hidden">
        <div className="p-6">
          {viewMode === "grid" ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredListings.map((listing) => (
                <div
                  key={listing.id}
                  className="bg-white/5 rounded-2xl border border-white/10 p-6 hover:border-emerald-400/30 transition-all duration-300 cursor-pointer group"
                  onClick={() => setSelectedListing(listing)}
                >
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 bg-emerald-400/20 rounded-xl flex items-center justify-center">
                        <Package className="w-6 h-6 text-emerald-400" />
                      </div>
                      <div>
                        <h3 className="text-white font-semibold">
                          {listing.title}
                        </h3>
                        <span className="text-gray-400 text-sm">
                          {listing.category}
                        </span>
                      </div>
                    </div>
                    <span
                      className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full border ${getStatusColor(
                        listing.status
                      )}`}
                    >
                      {listing.status}
                    </span>
                  </div>

                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="text-gray-400 text-sm">Price</span>
                      <span className="text-white font-semibold">
                        ${listing.price}/{listing.priceUnit}
                      </span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-gray-400 text-sm">Views</span>
                      <span className="text-blue-400 text-sm">
                        {listing.views}
                      </span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-gray-400 text-sm">Bookings</span>
                      <span className="text-emerald-400 text-sm">
                        {listing.bookings}
                      </span>
                    </div>
                  </div>

                  <div className="mt-4 pt-4 border-t border-white/10">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-400">Rating</span>
                      <div className="flex items-center gap-1">
                        <Star className="w-4 h-4 text-yellow-400 fill-current" />
                        <span className="text-white">{listing.rating}</span>
                        <span className="text-gray-400">
                          ({listing.reviews})
                        </span>
                      </div>
                    </div>
                    <div className="mt-2 flex flex-wrap gap-1">
                      {listing.tags.slice(0, 2).map((tag, idx) => (
                        <span
                          key={idx}
                          className="px-2 py-1 bg-white/10 rounded-lg text-xs text-gray-300"
                        >
                          {tag}
                        </span>
                      ))}
                      {listing.tags.length > 2 && (
                        <span className="px-2 py-1 bg-emerald-400/20 rounded-lg text-xs text-emerald-400">
                          +{listing.tags.length - 2} more
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="mt-4 flex gap-2">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelectedListing(listing);
                      }}
                      className="flex-1 px-3 py-2 bg-emerald-400 text-black rounded-lg hover:bg-emerald-500 transition-colors text-sm font-medium"
                    >
                      Edit
                    </button>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        // Handle toggle status
                      }}
                      className="flex-1 px-3 py-2 bg-blue-400 text-white rounded-lg hover:bg-blue-500 transition-colors text-sm font-medium"
                    >
                      {listing.status === "active" ? "Deactivate" : "Activate"}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="space-y-4">
              {filteredListings.map((listing) => (
                <div
                  key={listing.id}
                  className="bg-white/5 rounded-2xl border border-white/10 p-6 hover:border-emerald-400/30 transition-all duration-300 cursor-pointer group"
                  onClick={() => setSelectedListing(listing)}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="w-16 h-16 bg-emerald-400/20 rounded-xl flex items-center justify-center">
                        <Package className="w-8 h-8 text-emerald-400" />
                      </div>
                      <div className="flex-1">
                        <h3 className="text-white font-semibold text-lg">
                          {listing.title}
                        </h3>
                        <p className="text-gray-400 text-sm">
                          {listing.description}
                        </p>
                        <div className="flex items-center gap-4 mt-2">
                          <span className="text-gray-400 text-sm">
                            Category: {listing.category}
                          </span>
                          <span className="text-gray-400 text-sm">
                            Location: {listing.location}
                          </span>
                        </div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-white font-semibold text-lg">
                        ${listing.price}/{listing.priceUnit}
                      </div>
                      <span
                        className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full border ${getStatusColor(
                          listing.status
                        )}`}
                      >
                        {listing.status}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Listing Detail Modal */}
      {selectedListing && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-gray-900 rounded-2xl border border-white/10 max-w-4xl w-full max-h-[80vh] overflow-y-auto">
            <div className="p-6 border-b border-white/10">
              <div className="flex items-center justify-between">
                <h3 className="text-xl font-bold text-white flex items-center gap-2">
                  <Package className="w-5 h-5 text-emerald-400" />
                  Listing Details - {selectedListing.title}
                </h3>
                <button
                  onClick={() => setSelectedListing(null)}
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
                    <label className="text-gray-400 text-sm">Title</label>
                    <p className="text-white font-medium">
                      {selectedListing.title}
                    </p>
                  </div>
                  <div>
                    <label className="text-gray-400 text-sm">Category</label>
                    <p className="text-white">{selectedListing.category}</p>
                  </div>
                  <div>
                    <label className="text-gray-400 text-sm">Description</label>
                    <p className="text-gray-300">
                      {selectedListing.description}
                    </p>
                  </div>
                  <div>
                    <label className="text-gray-400 text-sm">Location</label>
                    <p className="text-white">{selectedListing.location}</p>
                  </div>
                </div>
                <div className="space-y-4">
                  <div>
                    <label className="text-gray-400 text-sm">Price</label>
                    <p className="text-white font-semibold text-lg">
                      ${selectedListing.price}/{selectedListing.priceUnit}
                    </p>
                  </div>
                  <div>
                    <label className="text-gray-400 text-sm">Status</label>
                    <span
                      className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full border ${getStatusColor(
                        selectedListing.status
                      )}`}
                    >
                      {selectedListing.status}
                    </span>
                  </div>
                  <div>
                    <label className="text-gray-400 text-sm">Created</label>
                    <p className="text-gray-300">{selectedListing.createdAt}</p>
                  </div>
                  <div>
                    <label className="text-gray-400 text-sm">
                      Availability
                    </label>
                    <p className="text-emerald-400">
                      {selectedListing.availability}
                    </p>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-white/5 rounded-xl p-4">
                  <div className="text-center">
                    <p className="text-gray-400 text-sm">Total Views</p>
                    <p className="text-white font-bold text-2xl">
                      {selectedListing.views}
                    </p>
                  </div>
                </div>
                <div className="bg-white/5 rounded-xl p-4">
                  <div className="text-center">
                    <p className="text-gray-400 text-sm">Inquiries</p>
                    <p className="text-white font-bold text-2xl">
                      {selectedListing.inquiries}
                    </p>
                  </div>
                </div>
                <div className="bg-white/5 rounded-xl p-4">
                  <div className="text-center">
                    <p className="text-gray-400 text-sm">Bookings</p>
                    <p className="text-white font-bold text-2xl">
                      {selectedListing.bookings}
                    </p>
                  </div>
                </div>
              </div>

              <div>
                <label className="text-gray-400 text-sm">
                  Rating & Reviews
                </label>
                <div className="flex items-center gap-2 mb-2">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`w-4 h-4 ${
                        i < selectedListing.rating
                          ? "text-yellow-400 fill-current"
                          : "text-gray-600"
                      }`}
                    />
                  ))}
                  <span className="text-white ml-2">
                    {selectedListing.rating}/5
                  </span>
                  <span className="text-gray-400">
                    ({selectedListing.reviews} reviews)
                  </span>
                </div>
              </div>

              <div>
                <label className="text-gray-400 text-sm">Tags</label>
                <div className="flex flex-wrap gap-2 mt-2">
                  {selectedListing.tags.map((tag, idx) => (
                    <span
                      key={idx}
                      className="px-3 py-1 bg-emerald-400/20 rounded-lg text-sm text-emerald-400 border border-emerald-400/30"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex space-x-3">
                <button className="flex-1 px-4 py-2 bg-emerald-400 text-black rounded-lg hover:bg-emerald-500 transition-colors font-semibold">
                  Edit Listing
                </button>
                <button className="flex-1 px-4 py-2 bg-blue-400 text-white rounded-lg hover:bg-blue-500 transition-colors font-semibold">
                  View Analytics
                </button>
                <button
                  onClick={() => setSelectedListing(null)}
                  className="px-4 py-2 bg-gray-400 text-white rounded-lg hover:bg-gray-500 transition-colors font-semibold"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

// MyCollaterals Component
const MyCollaterals = () => {
  const [selectedCollateral, setSelectedCollateral] = useState(null);
  const [viewMode, setViewMode] = useState("grid");
  const [filter, setFilter] = useState("all");
  const [showAddModal, setShowAddModal] = useState(false);

  const filteredCollaterals = mockCollaterals.filter(
    (collateral) => filter === "all" || collateral.status === filter
  );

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

  const getTypeIcon = (type) => {
    switch (type) {
      case "Equipment":
        return Package;
      case "Document":
        return FileText;
      case "Financial":
        return CreditCard;
      default:
        return Shield;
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

  return (
    <div className="space-y-6">
      {/* Enhanced Header */}
      <div className="bg-gradient-to-r from-purple-400/10 via-blue-400/10 to-emerald-400/10 rounded-2xl border border-white/10 p-6">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <h2 className="text-3xl font-bold text-white flex items-center gap-3">
              <Shield className="w-8 h-8 text-purple-400" />
              My Collaterals
            </h2>
            <p className="text-gray-300 mt-2">
              Manage your security deposits and collateral items
            </p>
          </div>
          <div className="flex gap-3">
            <div className="hidden md:flex bg-white/10 rounded-xl p-1">
              <button
                onClick={() => setViewMode("grid")}
                className={`p-2 rounded-lg transition-all ${
                  viewMode === "grid"
                    ? "bg-purple-400 text-black"
                    : "text-gray-400 hover:text-white"
                }`}
              >
                <Grid className="w-5 h-5" />
              </button>
              <button
                onClick={() => setViewMode("list")}
                className={`p-2 rounded-lg transition-all ${
                  viewMode === "list"
                    ? "bg-purple-400 text-black"
                    : "text-gray-400 hover:text-white"
                }`}
              >
                <List className="w-5 h-5" />
              </button>
            </div>
            <select
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
              className="px-4 py-2 rounded-xl bg-white/10 border border-white/20 text-white focus:outline-none focus:border-purple-400"
            >
              <option value="all">All Collaterals</option>
              <option value="approved">Approved</option>
              <option value="pending">Pending</option>
              <option value="rejected">Rejected</option>
            </select>
            <button
              onClick={() => setShowAddModal(true)}
              className="px-6 py-2 bg-purple-400 text-black rounded-xl hover:bg-purple-500 transition-all duration-200 flex items-center gap-2 font-semibold"
            >
              <Plus className="w-4 h-4" />
              Add Collateral
            </button>
          </div>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-gradient-to-br from-purple-400/20 to-purple-600/20 rounded-2xl border border-purple-400/30 p-6 hover:scale-105 transition-all duration-300">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-purple-400 text-sm font-medium">
                Total Collaterals
              </p>
              <p className="text-3xl font-bold text-white">
                {mockCollaterals.length}
              </p>
              <p className="text-purple-400 text-sm flex items-center gap-1">
                <Shield className="w-4 h-4" />
                Your deposits
              </p>
            </div>
            <div className="w-12 h-12 bg-purple-400/20 rounded-xl flex items-center justify-center">
              <Shield className="w-6 h-6 text-purple-400" />
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-br from-green-400/20 to-green-600/20 rounded-2xl border border-green-400/30 p-6 hover:scale-105 transition-all duration-300">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-green-400 text-sm font-medium">Approved</p>
              <p className="text-3xl font-bold text-white">
                {mockCollaterals.filter((c) => c.status === "approved").length}
              </p>
              <p className="text-green-400 text-sm flex items-center gap-1">
                <Check className="w-4 h-4" />
                Verified items
              </p>
            </div>
            <div className="w-12 h-12 bg-green-400/20 rounded-xl flex items-center justify-center">
              <Check className="w-6 h-6 text-green-400" />
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-br from-yellow-400/20 to-yellow-600/20 rounded-2xl border border-yellow-400/30 p-6 hover:scale-105 transition-all duration-300">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-yellow-400 text-sm font-medium">Pending</p>
              <p className="text-3xl font-bold text-white">
                {mockCollaterals.filter((c) => c.status === "pending").length}
              </p>
              <p className="text-yellow-400 text-sm flex items-center gap-1">
                <Clock className="w-4 h-4" />
                Under review
              </p>
            </div>
            <div className="w-12 h-12 bg-yellow-400/20 rounded-xl flex items-center justify-center">
              <Clock className="w-6 h-6 text-yellow-400" />
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-br from-blue-400/20 to-blue-600/20 rounded-2xl border border-blue-400/30 p-6 hover:scale-105 transition-all duration-300">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-blue-400 text-sm font-medium">Total Value</p>
              <p className="text-3xl font-bold text-white">
                $
                {mockCollaterals
                  .reduce((sum, c) => sum + c.value, 0)
                  .toLocaleString()}
              </p>
              <p className="text-blue-400 text-sm flex items-center gap-1">
                <DollarSign className="w-4 h-4" />
                Collateral worth
              </p>
            </div>
            <div className="w-12 h-12 bg-blue-400/20 rounded-xl flex items-center justify-center">
              <DollarSign className="w-6 h-6 text-blue-400" />
            </div>
          </div>
        </div>
      </div>

      {/* Collaterals Grid/List View */}
      <div className="bg-white/5 rounded-2xl border border-white/10 overflow-hidden">
        <div className="p-6">
          {viewMode === "grid" ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredCollaterals.map((collateral) => {
                const TypeIcon = getTypeIcon(collateral.type);
                return (
                  <div
                    key={collateral.id}
                    className="bg-white/5 rounded-2xl border border-white/10 p-6 hover:border-purple-400/30 transition-all duration-300 cursor-pointer group"
                    onClick={() => setSelectedCollateral(collateral)}
                  >
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-3">
                        <div className="w-12 h-12 bg-purple-400/20 rounded-xl flex items-center justify-center">
                          <TypeIcon className="w-6 h-6 text-purple-400" />
                        </div>
                        <div>
                          <h3 className="text-white font-semibold">
                            {collateral.title}
                          </h3>
                          <span className="text-gray-400 text-sm">
                            {collateral.type}
                          </span>
                        </div>
                      </div>
                      <span
                        className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full border ${getStatusColor(
                          collateral.status
                        )}`}
                      >
                        {collateral.status}
                      </span>
                    </div>

                    <div className="space-y-3">
                      <div className="flex justify-between items-center">
                        <span className="text-gray-400 text-sm">Value</span>
                        <span className="text-white font-semibold">
                          ${collateral.value.toLocaleString()}
                        </span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-gray-400 text-sm">Category</span>
                        <span className="text-blue-400 text-sm">
                          {collateral.category}
                        </span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-gray-400 text-sm">
                          Risk Score
                        </span>
                        <span
                          className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full border ${getRiskColor(
                            collateral.riskScore
                          )}`}
                        >
                          {collateral.riskScore}
                        </span>
                      </div>
                    </div>

                    <div className="mt-4 pt-4 border-t border-white/10">
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-gray-400">Submitted</span>
                        <span className="text-purple-400">
                          {collateral.submittedDate}
                        </span>
                      </div>
                      {collateral.approvedDate && (
                        <div className="flex items-center justify-between text-sm mt-1">
                          <span className="text-gray-400">Approved</span>
                          <span className="text-green-400">
                            {collateral.approvedDate}
                          </span>
                        </div>
                      )}
                    </div>

                    <div className="mt-4 flex gap-2">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          setSelectedCollateral(collateral);
                        }}
                        className="flex-1 px-3 py-2 bg-purple-400 text-black rounded-lg hover:bg-purple-500 transition-colors text-sm font-medium"
                      >
                        View Details
                      </button>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          // Handle edit collateral
                        }}
                        className="flex-1 px-3 py-2 bg-blue-400 text-white rounded-lg hover:bg-blue-500 transition-colors text-sm font-medium"
                      >
                        Edit
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="space-y-4">
              {filteredCollaterals.map((collateral) => {
                const TypeIcon = getTypeIcon(collateral.type);
                return (
                  <div
                    key={collateral.id}
                    className="bg-white/5 rounded-2xl border border-white/10 p-6 hover:border-purple-400/30 transition-all duration-300 cursor-pointer group"
                    onClick={() => setSelectedCollateral(collateral)}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <div className="w-16 h-16 bg-purple-400/20 rounded-xl flex items-center justify-center">
                          <TypeIcon className="w-8 h-8 text-purple-400" />
                        </div>
                        <div className="flex-1">
                          <h3 className="text-white font-semibold text-lg">
                            {collateral.title}
                          </h3>
                          <p className="text-gray-400 text-sm">
                            {collateral.description}
                          </p>
                          <div className="flex items-center gap-4 mt-2">
                            <span className="text-gray-400 text-sm">
                              Type: {collateral.type}
                            </span>
                            <span className="text-gray-400 text-sm">
                              Category: {collateral.category}
                            </span>
                          </div>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-white font-semibold text-lg">
                          ${collateral.value.toLocaleString()}
                        </div>
                        <span
                          className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full border ${getStatusColor(
                            collateral.status
                          )}`}
                        >
                          {collateral.status}
                        </span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {/* Collateral Detail Modal */}
      {selectedCollateral && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-gray-900 rounded-2xl border border-white/10 max-w-4xl w-full max-h-[80vh] overflow-y-auto">
            <div className="p-6 border-b border-white/10">
              <div className="flex items-center justify-between">
                <h3 className="text-xl font-bold text-white flex items-center gap-2">
                  <Shield className="w-5 h-5 text-purple-400" />
                  Collateral Details - {selectedCollateral.title}
                </h3>
                <button
                  onClick={() => setSelectedCollateral(null)}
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
                    <label className="text-gray-400 text-sm">Title</label>
                    <p className="text-white font-medium">
                      {selectedCollateral.title}
                    </p>
                  </div>
                  <div>
                    <label className="text-gray-400 text-sm">Type</label>
                    <p className="text-white">{selectedCollateral.type}</p>
                  </div>
                  <div>
                    <label className="text-gray-400 text-sm">Description</label>
                    <p className="text-gray-300">
                      {selectedCollateral.description}
                    </p>
                  </div>
                  <div>
                    <label className="text-gray-400 text-sm">Category</label>
                    <p className="text-white">{selectedCollateral.category}</p>
                  </div>
                </div>
                <div className="space-y-4">
                  <div>
                    <label className="text-gray-400 text-sm">Value</label>
                    <p className="text-white font-semibold text-lg">
                      ${selectedCollateral.value.toLocaleString()}
                    </p>
                  </div>
                  <div>
                    <label className="text-gray-400 text-sm">Status</label>
                    <span
                      className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full border ${getStatusColor(
                        selectedCollateral.status
                      )}`}
                    >
                      {selectedCollateral.status}
                    </span>
                  </div>
                  <div>
                    <label className="text-gray-400 text-sm">Risk Score</label>
                    <span
                      className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full border ${getRiskColor(
                        selectedCollateral.riskScore
                      )}`}
                    >
                      {selectedCollateral.riskScore}
                    </span>
                  </div>
                  <div>
                    <label className="text-gray-400 text-sm">
                      Verification Status
                    </label>
                    <span
                      className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full border ${
                        selectedCollateral.verificationStatus === "verified"
                          ? "bg-green-400/20 text-green-400 border-green-400/30"
                          : "bg-yellow-400/20 text-yellow-400 border-yellow-400/30"
                      }`}
                    >
                      {selectedCollateral.verificationStatus}
                    </span>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="text-gray-400 text-sm">
                    Submitted Date
                  </label>
                  <p className="text-white">
                    {selectedCollateral.submittedDate}
                  </p>
                </div>
                {selectedCollateral.approvedDate && (
                  <div>
                    <label className="text-gray-400 text-sm">
                      Approved Date
                    </label>
                    <p className="text-green-400">
                      {selectedCollateral.approvedDate}
                    </p>
                  </div>
                )}
              </div>

              {selectedCollateral.images.length > 0 && (
                <div>
                  <label className="text-gray-400 text-sm">Images</label>
                  <div className="flex gap-2 mt-2">
                    {selectedCollateral.images.map((image, idx) => (
                      <div
                        key={idx}
                        className="w-16 h-16 bg-white/10 rounded-lg flex items-center justify-center"
                      >
                        <Image className="w-6 h-6 text-gray-400" />
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {selectedCollateral.documents.length > 0 && (
                <div>
                  <label className="text-gray-400 text-sm">Documents</label>
                  <div className="flex gap-2 mt-2">
                    {selectedCollateral.documents.map((doc, idx) => (
                      <div
                        key={idx}
                        className="flex items-center gap-2 px-3 py-2 bg-white/10 rounded-lg"
                      >
                        <FileText className="w-4 h-4 text-gray-400" />
                        <span className="text-white text-sm">{doc}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <div className="flex space-x-3">
                <button className="flex-1 px-4 py-2 bg-purple-400 text-black rounded-lg hover:bg-purple-500 transition-colors font-semibold">
                  Edit Collateral
                </button>
                <button className="flex-1 px-4 py-2 bg-blue-400 text-white rounded-lg hover:bg-blue-500 transition-colors font-semibold">
                  Download Documents
                </button>
                <button
                  onClick={() => setSelectedCollateral(null)}
                  className="px-4 py-2 bg-gray-400 text-white rounded-lg hover:bg-gray-500 transition-colors font-semibold"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Add Collateral Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-gray-900 rounded-2xl border border-white/10 max-w-2xl w-full">
            <div className="p-6 border-b border-white/10">
              <div className="flex items-center justify-between">
                <h3 className="text-xl font-bold text-white flex items-center gap-2">
                  <Plus className="w-5 h-5 text-purple-400" />
                  Add New Collateral
                </h3>
                <button
                  onClick={() => setShowAddModal(false)}
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>
            <div className="p-6 space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="text-gray-400 text-sm">Title</label>
                  <input
                    type="text"
                    className="w-full px-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none focus:border-purple-400"
                    placeholder="Enter collateral title"
                  />
                </div>
                <div>
                  <label className="text-gray-400 text-sm">Type</label>
                  <select className="w-full px-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none focus:border-purple-400">
                    <option value="">Select type</option>
                    <option value="Equipment">Equipment</option>
                    <option value="Document">Document</option>
                    <option value="Financial">Financial</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="text-gray-400 text-sm">Description</label>
                <textarea
                  className="w-full px-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none focus:border-purple-400"
                  rows="3"
                  placeholder="Describe your collateral"
                />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="text-gray-400 text-sm">Value</label>
                  <input
                    type="number"
                    className="w-full px-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none focus:border-purple-400"
                    placeholder="Enter value"
                  />
                </div>
                <div>
                  <label className="text-gray-400 text-sm">Category</label>
                  <select className="w-full px-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none focus:border-purple-400">
                    <option value="">Select category</option>
                    <option value="Electronics">Electronics</option>
                    <option value="Identity">Identity</option>
                    <option value="Financial">Financial</option>
                  </select>
                </div>
              </div>
              <div className="flex space-x-3">
                <button className="flex-1 px-4 py-2 bg-purple-400 text-black rounded-lg hover:bg-purple-500 transition-colors font-semibold">
                  Add Collateral
                </button>
                <button
                  onClick={() => setShowAddModal(false)}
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

// AddNewItem Component - Multi-step form
const AddNewItem = () => {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    price: "",
    priceUnit: "day",
    category: "",
    location: "",
    images: [],
    features: [""],
    rules: [""],
    availability: "Now",
  });

  const totalSteps = 5;
  const progress = (currentStep / totalSteps) * 100;

  const steps = [
    { id: 1, title: "Basic Info", description: "Item title and description" },
    { id: 2, title: "Pricing", description: "Price and category" },
    { id: 3, title: "Location", description: "Where is your item located" },
    { id: 4, title: "Features", description: "Item features and rules" },
    { id: 5, title: "Images", description: "Upload item photos" },
  ];

  const handleInputChange = (field, value) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleArrayChange = (field, index, value) => {
    setFormData((prev) => ({
      ...prev,
      [field]: prev[field].map((item, i) => (i === index ? value : item)),
    }));
  };

  const addArrayItem = (field) => {
    setFormData((prev) => ({
      ...prev,
      [field]: [...prev[field], ""],
    }));
  };

  const removeArrayItem = (field, index) => {
    setFormData((prev) => ({
      ...prev,
      [field]: prev[field].filter((_, i) => i !== index),
    }));
  };

  const nextStep = () => {
    if (currentStep < totalSteps) {
      setCurrentStep(currentStep + 1);
    }
  };

  const prevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleSubmit = () => {
    // Handle form submission
    console.log("Form submitted:", formData);
    // Here you would typically send the data to your backend
  };

  const renderStep = () => {
    switch (currentStep) {
      case 1:
        return (
          <div className="space-y-6">
            <div>
              <label className="text-gray-400 text-sm font-medium">
                Item Title *
              </label>
              <input
                type="text"
                value={formData.title}
                onChange={(e) => handleInputChange("title", e.target.value)}
                className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white focus:outline-none focus:border-emerald-400 transition-colors"
                placeholder='e.g., MacBook Pro 16" M2'
              />
            </div>
            <div>
              <label className="text-gray-400 text-sm font-medium">
                Description *
              </label>
              <textarea
                value={formData.description}
                onChange={(e) =>
                  handleInputChange("description", e.target.value)
                }
                rows={4}
                className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white focus:outline-none focus:border-emerald-400 transition-colors resize-none"
                placeholder="Describe your item in detail..."
              />
            </div>
          </div>
        );

      case 2:
        return (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="text-gray-400 text-sm font-medium">
                  Price *
                </label>
                <input
                  type="number"
                  value={formData.price}
                  onChange={(e) => handleInputChange("price", e.target.value)}
                  className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white focus:outline-none focus:border-emerald-400 transition-colors"
                  placeholder="60"
                />
              </div>
              <div>
                <label className="text-gray-400 text-sm font-medium">
                  Price Unit *
                </label>
                <select
                  value={formData.priceUnit}
                  onChange={(e) =>
                    handleInputChange("priceUnit", e.target.value)
                  }
                  className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white focus:outline-none focus:border-emerald-400 transition-colors"
                >
                  <option value="day">Per Day</option>
                  <option value="week">Per Week</option>
                  <option value="month">Per Month</option>
                </select>
              </div>
            </div>
            <div>
              <label className="text-gray-400 text-sm font-medium">
                Category *
              </label>
              <select
                value={formData.category}
                onChange={(e) => handleInputChange("category", e.target.value)}
                className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white focus:outline-none focus:border-emerald-400 transition-colors"
              >
                <option value="">Select category</option>
                <option value="electronics">Electronics</option>
                <option value="sports">Sports & Outdoor</option>
                <option value="tools">Tools & Equipment</option>
                <option value="vehicles">Vehicles</option>
                <option value="furniture">Furniture</option>
                <option value="clothing">Clothing & Accessories</option>
                <option value="books">Books & Media</option>
                <option value="other">Other</option>
              </select>
            </div>
          </div>
        );

      case 3:
        return (
          <div className="space-y-6">
            <div>
              <label className="text-gray-400 text-sm font-medium">
                Location *
              </label>
              <input
                type="text"
                value={formData.location}
                onChange={(e) => handleInputChange("location", e.target.value)}
                className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white focus:outline-none focus:border-emerald-400 transition-colors"
                placeholder="e.g., San Francisco, CA"
              />
            </div>
            <div>
              <label className="text-gray-400 text-sm font-medium">
                Availability
              </label>
              <select
                value={formData.availability}
                onChange={(e) =>
                  handleInputChange("availability", e.target.value)
                }
                className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white focus:outline-none focus:border-emerald-400 transition-colors"
              >
                <option value="Now">Available Now</option>
                <option value="Next Week">Available Next Week</option>
                <option value="Next Month">Available Next Month</option>
              </select>
            </div>
          </div>
        );

      case 4:
        return (
          <div className="space-y-6">
            <div>
              <label className="text-gray-400 text-sm font-medium">
                Features
              </label>
              <div className="space-y-3">
                {formData.features.map((feature, index) => (
                  <div key={index} className="flex gap-3">
                    <input
                      type="text"
                      value={feature}
                      onChange={(e) =>
                        handleArrayChange("features", index, e.target.value)
                      }
                      className="flex-1 px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white focus:outline-none focus:border-emerald-400 transition-colors"
                      placeholder="e.g., M2 Pro chip with 12-core CPU"
                    />
                    {formData.features.length > 1 && (
                      <button
                        onClick={() => removeArrayItem("features", index)}
                        className="px-4 py-3 bg-red-400/20 text-red-400 rounded-xl hover:bg-red-400/30 transition-colors"
                      >
                        <Trash2 className="w-5 h-5" />
                      </button>
                    )}
                  </div>
                ))}
                <button
                  onClick={() => addArrayItem("features")}
                  className="w-full px-4 py-3 border-2 border-dashed border-emerald-400/30 text-emerald-400 rounded-xl hover:border-emerald-400/50 transition-colors flex items-center justify-center gap-2"
                >
                  <Plus className="w-5 h-5" />
                  Add Feature
                </button>
              </div>
            </div>
            <div>
              <label className="text-gray-400 text-sm font-medium">
                Rules & Requirements
              </label>
              <div className="space-y-3">
                {formData.rules.map((rule, index) => (
                  <div key={index} className="flex gap-3">
                    <input
                      type="text"
                      value={rule}
                      onChange={(e) =>
                        handleArrayChange("rules", index, e.target.value)
                      }
                      className="flex-1 px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white focus:outline-none focus:border-emerald-400 transition-colors"
                      placeholder="e.g., ID and credit card required"
                    />
                    {formData.rules.length > 1 && (
                      <button
                        onClick={() => removeArrayItem("rules", index)}
                        className="px-4 py-3 bg-red-400/20 text-red-400 rounded-xl hover:bg-red-400/30 transition-colors"
                      >
                        <Trash2 className="w-5 h-5" />
                      </button>
                    )}
                  </div>
                ))}
                <button
                  onClick={() => addArrayItem("rules")}
                  className="w-full px-4 py-3 border-2 border-dashed border-emerald-400/30 text-emerald-400 rounded-xl hover:border-emerald-400/50 transition-colors flex items-center justify-center gap-2"
                >
                  <Plus className="w-5 h-5" />
                  Add Rule
                </button>
              </div>
            </div>
          </div>
        );

      case 5:
        return (
          <div className="space-y-6">
            <div>
              <label className="text-gray-400 text-sm font-medium">
                Upload Images
              </label>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {formData.images.map((image, index) => (
                  <div key={index} className="relative group">
                    <img
                      src={image}
                      alt={`Item ${index + 1}`}
                      className="w-full h-32 object-cover rounded-xl"
                    />
                    <button
                      onClick={() => {
                        const newImages = formData.images.filter(
                          (_, i) => i !== index
                        );
                        setFormData((prev) => ({ ...prev, images: newImages }));
                      }}
                      className="absolute top-2 right-2 p-1 bg-red-500 text-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                ))}
                <div className="w-full h-32 border-2 border-dashed border-emerald-400/30 rounded-xl flex items-center justify-center text-emerald-400 hover:border-emerald-400/50 transition-colors cursor-pointer">
                  <div className="text-center">
                    <Upload className="w-8 h-8 mx-auto mb-2" />
                    <p className="text-sm">Add Image</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="bg-emerald-400/10 border border-emerald-400/30 rounded-xl p-4">
              <h4 className="text-emerald-400 font-semibold mb-2">
                Image Guidelines
              </h4>
              <ul className="text-gray-300 text-sm space-y-1">
                <li>• Upload high-quality photos (minimum 800x600px)</li>
                <li>• Show your item from different angles</li>
                <li>• Include any damage or wear in photos</li>
                <li>• Maximum 10 images per item</li>
              </ul>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="space-y-6">
      {/* Enhanced Header */}
      <div className="bg-gradient-to-r from-emerald-400/10 via-blue-400/10 to-purple-400/10 rounded-2xl border border-white/10 p-6">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <h2 className="text-3xl font-bold text-white flex items-center gap-3">
              <Plus className="w-8 h-8 text-emerald-400" />
              Add New Item
            </h2>
            <p className="text-gray-300 mt-2">
              Create a new listing for your rental item
            </p>
          </div>
          <div className="flex items-center gap-3">
            <div className="text-right">
              <p className="text-white font-semibold">
                Step {currentStep} of {totalSteps}
              </p>
              <p className="text-gray-400 text-sm">
                {steps[currentStep - 1]?.title}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="bg-white/5 rounded-2xl border border-white/10 p-6">
        <div className="mb-4">
          <div className="flex justify-between items-center mb-2">
            <span className="text-white font-medium">Progress</span>
            <span className="text-emerald-400 font-semibold">
              {Math.round(progress)}%
            </span>
          </div>
          <div className="w-full bg-white/10 rounded-full h-2">
            <div
              className="bg-gradient-to-r from-emerald-400 to-blue-400 h-2 rounded-full transition-all duration-500"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        {/* Step Indicators */}
        <div className="flex justify-between">
          {steps.map((step, index) => (
            <div key={step.id} className="flex flex-col items-center">
              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold transition-all duration-300 ${
                  currentStep > step.id
                    ? "bg-emerald-400 text-black"
                    : currentStep === step.id
                    ? "bg-blue-400 text-black"
                    : "bg-white/10 text-gray-400"
                }`}
              >
                {currentStep > step.id ? (
                  <Check className="w-4 h-4" />
                ) : (
                  step.id
                )}
              </div>
              <div className="text-center mt-2">
                <p
                  className={`text-xs font-medium ${
                    currentStep >= step.id ? "text-white" : "text-gray-400"
                  }`}
                >
                  {step.title}
                </p>
                <p className="text-xs text-gray-500 hidden sm:block">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Form Content */}
      <div className="bg-white/5 rounded-2xl border border-white/10 p-6">
        <div className="mb-6">
          <h3 className="text-xl font-bold text-white mb-2">
            {steps[currentStep - 1]?.title}
          </h3>
          <p className="text-gray-400">{steps[currentStep - 1]?.description}</p>
        </div>

        {renderStep()}

        {/* Navigation Buttons */}
        <div className="flex justify-between mt-8 pt-6 border-t border-white/10">
          <button
            onClick={prevStep}
            disabled={currentStep === 1}
            className={`px-6 py-3 rounded-xl font-semibold transition-all duration-200 flex items-center gap-2 ${
              currentStep === 1
                ? "bg-gray-400/20 text-gray-500 cursor-not-allowed"
                : "bg-white/10 text-white hover:bg-white/20"
            }`}
          >
            <ChevronLeft className="w-5 h-5" />
            Previous
          </button>

          <div className="flex gap-3">
            {currentStep < totalSteps ? (
              <button
                onClick={nextStep}
                className="px-6 py-3 bg-emerald-400 text-black rounded-xl font-semibold hover:bg-emerald-500 transition-all duration-200 flex items-center gap-2"
              >
                Next
                <ChevronRight className="w-5 h-5" />
              </button>
            ) : (
              <button
                onClick={handleSubmit}
                className="px-6 py-3 bg-emerald-400 text-black rounded-xl font-semibold hover:bg-emerald-500 transition-all duration-200 flex items-center gap-2"
              >
                <Check className="w-5 h-5" />
                Create Listing
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Preview Card */}
      {formData.title && (
        <div className="bg-white/5 rounded-2xl border border-white/10 p-6">
          <h3 className="text-lg font-bold text-white mb-4">Preview</h3>
          <div className="bg-white/5 rounded-xl p-4">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-12 h-12 bg-emerald-400/20 rounded-xl flex items-center justify-center">
                <Package className="w-6 h-6 text-emerald-400" />
              </div>
              <div>
                <h4 className="text-white font-semibold">
                  {formData.title || "Item Title"}
                </h4>
                <p className="text-gray-400 text-sm">
                  {formData.category || "Category"}
                </p>
              </div>
            </div>
            {formData.description && (
              <p className="text-gray-300 text-sm mb-3">
                {formData.description}
              </p>
            )}
            {formData.price && (
              <div className="flex items-center justify-between">
                <span className="text-emerald-400 font-semibold">
                  ${formData.price}/{formData.priceUnit}
                </span>
                <span className="text-gray-400 text-sm">
                  {formData.location || "Location"}
                </span>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

// Earnings Component
const Earnings = () => {
  const [selectedPeriod, setSelectedPeriod] = useState("month");
  const [selectedTransaction, setSelectedTransaction] = useState(null);

  const getStatusColor = (status) => {
    switch (status) {
      case "completed":
        return "bg-green-400/20 text-green-400 border-green-400/30";
      case "pending":
        return "bg-yellow-400/20 text-yellow-400 border-yellow-400/30";
      default:
        return "bg-gray-400/20 text-gray-400 border-gray-400/30";
    }
  };

  return (
    <div className="space-y-6">
      {/* Enhanced Header */}
      <div className="bg-gradient-to-r from-green-400/10 via-emerald-400/10 to-blue-400/10 rounded-2xl border border-white/10 p-6">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <h2 className="text-3xl font-bold text-white flex items-center gap-3">
              <DollarSign className="w-8 h-8 text-green-400" />
              Earnings Dashboard
            </h2>
            <p className="text-gray-300 mt-2">
              Track your rental income and financial performance
            </p>
          </div>
          <div className="flex gap-3">
            <select
              value={selectedPeriod}
              onChange={(e) => setSelectedPeriod(e.target.value)}
              className="px-4 py-2 rounded-xl bg-white/10 border border-white/20 text-white focus:outline-none focus:border-green-400"
            >
              <option value="week">This Week</option>
              <option value="month">This Month</option>
              <option value="quarter">This Quarter</option>
              <option value="year">This Year</option>
            </select>
            <button className="px-6 py-2 bg-green-400 text-black rounded-xl hover:bg-green-500 transition-all duration-200 flex items-center gap-2 font-semibold">
              <Download className="w-4 h-4" />
              Export
            </button>
          </div>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-gradient-to-br from-green-400/20 to-green-600/20 rounded-2xl border border-green-400/30 p-6 hover:scale-105 transition-all duration-300">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-green-400 text-sm font-medium">
                Total Earnings
              </p>
              <p className="text-3xl font-bold text-white">
                ${mockEarningsData.totalEarnings.toLocaleString()}
              </p>
              <p className="text-green-400 text-sm flex items-center gap-1">
                <TrendingUp className="w-4 h-4" />+
                {mockEarningsData.monthlyGrowth}% this month
              </p>
            </div>
            <div className="w-12 h-12 bg-green-400/20 rounded-xl flex items-center justify-center">
              <DollarSign className="w-6 h-6 text-green-400" />
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-br from-blue-400/20 to-blue-600/20 rounded-2xl border border-blue-400/30 p-6 hover:scale-105 transition-all duration-300">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-blue-400 text-sm font-medium">This Month</p>
              <p className="text-3xl font-bold text-white">
                ${mockEarningsData.thisMonth.toLocaleString()}
              </p>
              <p className="text-blue-400 text-sm flex items-center gap-1">
                <Calendar className="w-4 h-4" />
                {mockEarningsData.totalRentals} rentals
              </p>
            </div>
            <div className="w-12 h-12 bg-blue-400/20 rounded-xl flex items-center justify-center">
              <Calendar className="w-6 h-6 text-blue-400" />
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-br from-purple-400/20 to-purple-600/20 rounded-2xl border border-purple-400/30 p-6 hover:scale-105 transition-all duration-300">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-purple-400 text-sm font-medium">
                Pending Payouts
              </p>
              <p className="text-3xl font-bold text-white">
                ${mockEarningsData.pendingPayouts.toLocaleString()}
              </p>
              <p className="text-purple-400 text-sm flex items-center gap-1">
                <Clock className="w-4 h-4" />
                Available for withdrawal
              </p>
            </div>
            <div className="w-12 h-12 bg-purple-400/20 rounded-xl flex items-center justify-center">
              <Clock className="w-6 h-6 text-purple-400" />
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-br from-emerald-400/20 to-emerald-600/20 rounded-2xl border border-emerald-400/30 p-6 hover:scale-105 transition-all duration-300">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-emerald-400 text-sm font-medium">
                Avg. Per Rental
              </p>
              <p className="text-3xl font-bold text-white">
                ${mockEarningsData.averagePerRental.toLocaleString()}
              </p>
              <p className="text-emerald-400 text-sm flex items-center gap-1">
                <BarChart3 className="w-4 h-4" />
                Per rental
              </p>
            </div>
            <div className="w-12 h-12 bg-emerald-400/20 rounded-xl flex items-center justify-center">
              <BarChart3 className="w-6 h-6 text-emerald-400" />
            </div>
          </div>
        </div>
      </div>

      {/* Charts and Analytics */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Monthly Earnings Chart */}
        <div className="bg-white/5 rounded-2xl border border-white/10 p-6">
          <h3 className="text-xl font-bold text-white mb-4">
            Monthly Earnings
          </h3>
          <div className="space-y-4">
            {mockEarningsData.monthlyData.map((data, index) => (
              <div key={index} className="flex items-center justify-between">
                <span className="text-gray-400 text-sm">{data.month}</span>
                <div className="flex items-center gap-3">
                  <div className="w-32 bg-white/10 rounded-full h-2">
                    <div
                      className="bg-gradient-to-r from-green-400 to-emerald-400 h-2 rounded-full"
                      style={{ width: `${(data.earnings / 1000) * 100}%` }}
                    />
                  </div>
                  <span className="text-white font-semibold">
                    ${data.earnings}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Top Earning Items */}
        <div className="bg-white/5 rounded-2xl border border-white/10 p-6">
          <h3 className="text-xl font-bold text-white mb-4">
            Top Earning Items
          </h3>
          <div className="space-y-4">
            {mockEarningsData.topEarningItems.map((item, index) => (
              <div
                key={index}
                className="flex items-center justify-between p-3 bg-white/5 rounded-xl"
              >
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-green-400/20 rounded-lg flex items-center justify-center">
                    <Package className="w-4 h-4 text-green-400" />
                  </div>
                  <div>
                    <p className="text-white font-medium">{item.name}</p>
                    <p className="text-gray-400 text-sm">
                      {item.rentals} rentals
                    </p>
                  </div>
                </div>
                <span className="text-green-400 font-semibold">
                  ${item.earnings}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Recent Transactions */}
      <div className="bg-white/5 rounded-2xl border border-white/10 overflow-hidden">
        <div className="p-6 border-b border-white/10">
          <h3 className="text-xl font-bold text-white">Recent Transactions</h3>
        </div>
        <div className="p-6">
          <div className="space-y-4">
            {mockEarningsData.recentTransactions.map((transaction) => (
              <div
                key={transaction.id}
                className="flex items-center justify-between p-4 bg-white/5 rounded-xl hover:bg-white/10 transition-colors cursor-pointer"
                onClick={() => setSelectedTransaction(transaction)}
              >
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-green-400/20 rounded-xl flex items-center justify-center">
                    <Package className="w-5 h-5 text-green-400" />
                  </div>
                  <div>
                    <p className="text-white font-medium">{transaction.item}</p>
                    <p className="text-gray-400 text-sm">
                      Rented by {transaction.renter}
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-green-400 font-semibold">
                    ${transaction.amount}
                  </p>
                  <p className="text-gray-400 text-sm">{transaction.date}</p>
                </div>
                <span
                  className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full border ${getStatusColor(
                    transaction.status
                  )}`}
                >
                  {transaction.status}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Transaction Detail Modal */}
      {selectedTransaction && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-gray-900 rounded-2xl border border-white/10 max-w-md w-full">
            <div className="p-6 border-b border-white/10">
              <div className="flex items-center justify-between">
                <h3 className="text-xl font-bold text-white">
                  Transaction Details
                </h3>
                <button
                  onClick={() => setSelectedTransaction(null)}
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>
            <div className="p-6 space-y-4">
              <div>
                <label className="text-gray-400 text-sm">Item</label>
                <p className="text-white font-medium">
                  {selectedTransaction.item}
                </p>
              </div>
              <div>
                <label className="text-gray-400 text-sm">Renter</label>
                <p className="text-white">{selectedTransaction.renter}</p>
              </div>
              <div>
                <label className="text-gray-400 text-sm">Amount</label>
                <p className="text-green-400 font-semibold text-lg">
                  ${selectedTransaction.amount}
                </p>
              </div>
              <div>
                <label className="text-gray-400 text-sm">Date</label>
                <p className="text-white">{selectedTransaction.date}</p>
              </div>
              <div>
                <label className="text-gray-400 text-sm">Status</label>
                <span
                  className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full border ${getStatusColor(
                    selectedTransaction.status
                  )}`}
                >
                  {selectedTransaction.status}
                </span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

// Wallet & Deposit Component
const WalletDeposit = () => {
  const [selectedTransaction, setSelectedTransaction] = useState(null);
  const [showWithdrawModal, setShowWithdrawModal] = useState(false);
  const [showAddPaymentMethod, setShowAddPaymentMethod] = useState(false);

  const getTransactionTypeColor = (type) => {
    switch (type) {
      case "earning":
        return "bg-green-400/20 text-green-400 border-green-400/30";
      case "withdrawal":
        return "bg-red-400/20 text-red-400 border-red-400/30";
      case "deposit":
        return "bg-blue-400/20 text-blue-400 border-blue-400/30";
      case "fee":
        return "bg-yellow-400/20 text-yellow-400 border-yellow-400/30";
      default:
        return "bg-gray-400/20 text-gray-400 border-gray-400/30";
    }
  };

  const getTransactionIcon = (type) => {
    switch (type) {
      case "earning":
        return DollarSign;
      case "withdrawal":
        return Download;
      case "deposit":
        return Upload;
      case "fee":
        return AlertTriangle;
      default:
        return DollarSign;
    }
  };

  return (
    <div className="space-y-6">
      {/* Enhanced Header */}
      <div className="bg-gradient-to-r from-blue-400/10 via-purple-400/10 to-emerald-400/10 rounded-2xl border border-white/10 p-6">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <h2 className="text-3xl font-bold text-white flex items-center gap-3">
              <Wallet className="w-8 h-8 text-blue-400" />
              Wallet & Deposits
            </h2>
            <p className="text-gray-300 mt-2">
              Manage your funds, deposits, and payment methods
            </p>
          </div>
          <div className="flex gap-3">
            <button
              onClick={() => setShowWithdrawModal(true)}
              className="px-6 py-2 bg-blue-400 text-black rounded-xl hover:bg-blue-500 transition-all duration-200 flex items-center gap-2 font-semibold"
            >
              <Download className="w-4 h-4" />
              Withdraw
            </button>
            <button
              onClick={() => setShowAddPaymentMethod(true)}
              className="px-6 py-2 bg-emerald-400 text-black rounded-xl hover:bg-emerald-500 transition-all duration-200 flex items-center gap-2 font-semibold"
            >
              <Plus className="w-4 h-4" />
              Add Payment Method
            </button>
          </div>
        </div>
      </div>

      {/* Balance Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-gradient-to-br from-blue-400/20 to-blue-600/20 rounded-2xl border border-blue-400/30 p-6 hover:scale-105 transition-all duration-300">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-blue-400 text-sm font-medium">Total Balance</p>
              <p className="text-3xl font-bold text-white">
                ${mockWalletData.balance.toLocaleString()}
              </p>
              <p className="text-blue-400 text-sm flex items-center gap-1">
                <Wallet className="w-4 h-4" />
                All funds
              </p>
            </div>
            <div className="w-12 h-12 bg-blue-400/20 rounded-xl flex items-center justify-center">
              <Wallet className="w-6 h-6 text-blue-400" />
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-br from-green-400/20 to-green-600/20 rounded-2xl border border-green-400/30 p-6 hover:scale-105 transition-all duration-300">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-green-400 text-sm font-medium">
                Available Balance
              </p>
              <p className="text-3xl font-bold text-white">
                ${mockWalletData.availableBalance.toLocaleString()}
              </p>
              <p className="text-green-400 text-sm flex items-center gap-1">
                <Check className="w-4 h-4" />
                Ready to withdraw
              </p>
            </div>
            <div className="w-12 h-12 bg-green-400/20 rounded-xl flex items-center justify-center">
              <Check className="w-6 h-6 text-green-400" />
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-br from-yellow-400/20 to-yellow-600/20 rounded-2xl border border-yellow-400/30 p-6 hover:scale-105 transition-all duration-300">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-yellow-400 text-sm font-medium">
                Pending Balance
              </p>
              <p className="text-3xl font-bold text-white">
                ${mockWalletData.pendingBalance.toLocaleString()}
              </p>
              <p className="text-yellow-400 text-sm flex items-center gap-1">
                <Clock className="w-4 h-4" />
                Processing
              </p>
            </div>
            <div className="w-12 h-12 bg-yellow-400/20 rounded-xl flex items-center justify-center">
              <Clock className="w-6 h-6 text-yellow-400" />
            </div>
          </div>
        </div>
      </div>

      {/* Financial Summary */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white/5 rounded-2xl border border-white/10 p-6">
          <h3 className="text-xl font-bold text-white mb-4">
            Financial Summary
          </h3>
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <span className="text-gray-400">Total Deposits</span>
              <span className="text-green-400 font-semibold">
                ${mockWalletData.totalDeposits.toLocaleString()}
              </span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-gray-400">Total Withdrawals</span>
              <span className="text-red-400 font-semibold">
                -${mockWalletData.totalWithdrawals.toLocaleString()}
              </span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-gray-400">Security Deposits</span>
              <span className="text-blue-400 font-semibold">
                ${mockWalletData.securityDeposits.toLocaleString()}
              </span>
            </div>
            <div className="pt-4 border-t border-white/10">
              <div className="flex justify-between items-center">
                <span className="text-white font-semibold">Net Balance</span>
                <span className="text-white font-bold text-lg">
                  ${mockWalletData.balance.toLocaleString()}
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white/5 rounded-2xl border border-white/10 p-6">
          <h3 className="text-xl font-bold text-white mb-4">Payment Methods</h3>
          <div className="space-y-3">
            {mockWalletData.paymentMethods.map((method) => (
              <div
                key={method.id}
                className="flex items-center justify-between p-3 bg-white/5 rounded-xl"
              >
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-blue-400/20 rounded-lg flex items-center justify-center">
                    <CreditCard className="w-4 h-4 text-blue-400" />
                  </div>
                  <div>
                    <p className="text-white font-medium">{method.name}</p>
                    <p className="text-gray-400 text-sm">{method.account}</p>
                  </div>
                </div>
                {method.isDefault && (
                  <span className="px-2 py-1 bg-green-400/20 text-green-400 text-xs rounded-full">
                    Default
                  </span>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Recent Transactions */}
      <div className="bg-white/5 rounded-2xl border border-white/10 overflow-hidden">
        <div className="p-6 border-b border-white/10">
          <h3 className="text-xl font-bold text-white">Recent Transactions</h3>
        </div>
        <div className="p-6">
          <div className="space-y-4">
            {mockWalletData.recentTransactions.map((transaction) => {
              const TransactionIcon = getTransactionIcon(transaction.type);
              return (
                <div
                  key={transaction.id}
                  className="flex items-center justify-between p-4 bg-white/5 rounded-xl hover:bg-white/10 transition-colors cursor-pointer"
                  onClick={() => setSelectedTransaction(transaction)}
                >
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 bg-blue-400/20 rounded-xl flex items-center justify-center">
                      <TransactionIcon className="w-5 h-5 text-blue-400" />
                    </div>
                    <div>
                      <p className="text-white font-medium">
                        {transaction.description}
                      </p>
                      <p className="text-gray-400 text-sm">
                        {transaction.date}
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p
                      className={`font-semibold ${
                        transaction.type === "withdrawal" ||
                        transaction.type === "fee"
                          ? "text-red-400"
                          : "text-green-400"
                      }`}
                    >
                      {transaction.type === "withdrawal" ||
                      transaction.type === "fee"
                        ? "-"
                        : "+"}
                      ${Math.abs(transaction.amount)}
                    </p>
                    <span
                      className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full border ${getTransactionTypeColor(
                        transaction.type
                      )}`}
                    >
                      {transaction.type}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Withdraw Modal */}
      {showWithdrawModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-gray-900 rounded-2xl border border-white/10 max-w-md w-full">
            <div className="p-6 border-b border-white/10">
              <div className="flex items-center justify-between">
                <h3 className="text-xl font-bold text-white">Withdraw Funds</h3>
                <button
                  onClick={() => setShowWithdrawModal(false)}
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>
            <div className="p-6 space-y-6">
              <div>
                <label className="text-gray-400 text-sm">
                  Available Balance
                </label>
                <p className="text-white font-semibold text-lg">
                  ${mockWalletData.availableBalance.toLocaleString()}
                </p>
              </div>
              <div>
                <label className="text-gray-400 text-sm">
                  Withdrawal Amount
                </label>
                <input
                  type="number"
                  className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white focus:outline-none focus:border-blue-400 transition-colors"
                  placeholder="Enter amount"
                />
              </div>
              <div>
                <label className="text-gray-400 text-sm">Payment Method</label>
                <select className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white focus:outline-none focus:border-blue-400 transition-colors">
                  <option value="">Select payment method</option>
                  {mockWalletData.paymentMethods.map((method) => (
                    <option key={method.id} value={method.id}>
                      {method.name} - {method.account}
                    </option>
                  ))}
                </select>
              </div>
              <div className="flex space-x-3">
                <button className="flex-1 px-4 py-2 bg-blue-400 text-black rounded-lg hover:bg-blue-500 transition-colors font-semibold">
                  Withdraw
                </button>
                <button
                  onClick={() => setShowWithdrawModal(false)}
                  className="px-4 py-2 bg-gray-400 text-white rounded-lg hover:bg-gray-500 transition-colors font-semibold"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Add Payment Method Modal */}
      {showAddPaymentMethod && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-gray-900 rounded-2xl border border-white/10 max-w-md w-full">
            <div className="p-6 border-b border-white/10">
              <div className="flex items-center justify-between">
                <h3 className="text-xl font-bold text-white">
                  Add Payment Method
                </h3>
                <button
                  onClick={() => setShowAddPaymentMethod(false)}
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>
            <div className="p-6 space-y-6">
              <div>
                <label className="text-gray-400 text-sm">Payment Type</label>
                <select className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white focus:outline-none focus:border-emerald-400 transition-colors">
                  <option value="">Select type</option>
                  <option value="bank">Bank Account</option>
                  <option value="card">Credit/Debit Card</option>
                </select>
              </div>
              <div>
                <label className="text-gray-400 text-sm">Account Name</label>
                <input
                  type="text"
                  className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white focus:outline-none focus:border-emerald-400 transition-colors"
                  placeholder="Enter account name"
                />
              </div>
              <div>
                <label className="text-gray-400 text-sm">Account Number</label>
                <input
                  type="text"
                  className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white focus:outline-none focus:border-emerald-400 transition-colors"
                  placeholder="Enter account number"
                />
              </div>
              <div className="flex space-x-3">
                <button className="flex-1 px-4 py-2 bg-emerald-400 text-black rounded-lg hover:bg-emerald-500 transition-colors font-semibold">
                  Add Method
                </button>
                <button
                  onClick={() => setShowAddPaymentMethod(false)}
                  className="px-4 py-2 bg-gray-400 text-white rounded-lg hover:bg-gray-500 transition-colors font-semibold"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Transaction Detail Modal */}
      {selectedTransaction && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-gray-900 rounded-2xl border border-white/10 max-w-md w-full">
            <div className="p-6 border-b border-white/10">
              <div className="flex items-center justify-between">
                <h3 className="text-xl font-bold text-white">
                  Transaction Details
                </h3>
                <button
                  onClick={() => setSelectedTransaction(null)}
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>
            <div className="p-6 space-y-4">
              <div>
                <label className="text-gray-400 text-sm">Description</label>
                <p className="text-white font-medium">
                  {selectedTransaction.description}
                </p>
              </div>
              <div>
                <label className="text-gray-400 text-sm">Amount</label>
                <p
                  className={`font-semibold text-lg ${
                    selectedTransaction.type === "withdrawal" ||
                    selectedTransaction.type === "fee"
                      ? "text-red-400"
                      : "text-green-400"
                  }`}
                >
                  {selectedTransaction.type === "withdrawal" ||
                  selectedTransaction.type === "fee"
                    ? "-"
                    : "+"}
                  ${Math.abs(selectedTransaction.amount)}
                </p>
              </div>
              <div>
                <label className="text-gray-400 text-sm">Type</label>
                <span
                  className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full border ${getTransactionTypeColor(
                    selectedTransaction.type
                  )}`}
                >
                  {selectedTransaction.type}
                </span>
              </div>
              <div>
                <label className="text-gray-400 text-sm">Date</label>
                <p className="text-white">{selectedTransaction.date}</p>
              </div>
              <div>
                <label className="text-gray-400 text-sm">Status</label>
                <span className="inline-flex px-2 py-1 text-xs font-semibold rounded-full border bg-green-400/20 text-green-400 border-green-400/30">
                  {selectedTransaction.status}
                </span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

// Mock data for premium, favorites, and reviews
const mockPremiumData = {
  currentPlan: {
    name: "Basic",
    price: 0,
    features: [
      "Up to 5 active listings",
      "Basic analytics",
      "Standard support",
      "2% platform fee",
    ],
    limitations: [
      "No priority listing",
      "Limited analytics",
      "Standard customer support",
    ],
  },
  availablePlans: [
    {
      id: "basic",
      name: "Basic",
      price: 0,
      period: "month",
      features: [
        "Up to 5 active listings",
        "Basic analytics",
        "Standard support",
        "2% platform fee",
      ],
      popular: false,
    },
    {
      id: "pro",
      name: "Pro",
      price: 19.99,
      period: "month",
      features: [
        "Up to 20 active listings",
        "Advanced analytics",
        "Priority support",
        "1.5% platform fee",
        "Featured listings",
        "Custom branding",
      ],
      popular: true,
    },
    {
      id: "premium",
      name: "Premium",
      price: 39.99,
      period: "month",
      features: [
        "Unlimited listings",
        "Premium analytics",
        "24/7 priority support",
        "1% platform fee",
        "Featured listings",
        "Custom branding",
        "API access",
        "White-label options",
      ],
      popular: false,
    },
  ],
  usage: {
    listingsUsed: 3,
    listingsLimit: 5,
    analyticsViews: 45,
    supportTickets: 2,
  },
};

const mockFavoritesData = {
  totalFavorites: 12,
  categories: [
    { name: "Electronics", count: 5 },
    { name: "Sports", count: 3 },
    { name: "Tools", count: 2 },
    { name: "Vehicles", count: 2 },
  ],
  favorites: [
    {
      id: 1,
      title: 'MacBook Pro 16" M2',
      category: "Electronics",
      price: 60,
      priceUnit: "day",
      rating: 4.9,
      reviews: 42,
      image:
        "https://images.pexels.com/photos/18105/pexels-photo.jpg?auto=compress&cs=tinysrgb&w=600",
      owner: "John Smith",
      location: "San Francisco, CA",
      availability: "Now",
      addedDate: "2024-03-15",
    },
    {
      id: 2,
      title: "DJI Drone Pro",
      category: "Electronics",
      price: 75,
      priceUnit: "day",
      rating: 4.8,
      reviews: 28,
      image:
        "https://images.pexels.com/photos/705675/pexels-photo-705675.jpeg?auto=compress&cs=tinysrgb&w=600",
      owner: "Sarah Wilson",
      location: "Los Angeles, CA",
      availability: "Now",
      addedDate: "2024-03-10",
    },
    {
      id: 3,
      title: "Mountain Bike Trail",
      category: "Sports",
      price: 35,
      priceUnit: "day",
      rating: 4.7,
      reviews: 15,
      image:
        "https://images.pexels.com/photos/2158963/pexels-photo-2158963.jpeg?auto=compress&cs=tinysrgb&w=600",
      owner: "Mike Johnson",
      location: "Denver, CO",
      availability: "Next Week",
      addedDate: "2024-03-08",
    },
  ],
};

const mockReviewsData = {
  totalReviews: 24,
  averageRating: 4.8,
  ratingBreakdown: [
    { stars: 5, count: 18, percentage: 75 },
    { stars: 4, count: 4, percentage: 17 },
    { stars: 3, count: 1, percentage: 4 },
    { stars: 2, count: 1, percentage: 4 },
    { stars: 1, count: 0, percentage: 0 },
  ],
  reviews: [
    {
      id: 1,
      item: 'MacBook Pro 16" M2',
      renter: "Alex Brown",
      rating: 5,
      review:
        "Excellent experience! The MacBook was in perfect condition and the owner was very professional. Highly recommend!",
      date: "2024-03-20",
      response:
        "Thank you Alex! We're glad you had a great experience. Looking forward to renting to you again.",
      responseDate: "2024-03-21",
    },
    {
      id: 2,
      item: "DJI Drone Pro",
      renter: "Emma Davis",
      rating: 4,
      review:
        "Great drone, worked perfectly for my photography project. Owner was helpful with setup instructions.",
      date: "2024-03-18",
      response: null,
    },
    {
      id: 3,
      item: "Mountain Bike Trail",
      renter: "David Wilson",
      rating: 5,
      review:
        "Amazing bike! Perfect for the trails. Owner provided great recommendations for local routes.",
      date: "2024-03-15",
      response:
        "Thanks David! Happy to hear you enjoyed the trails. Come back anytime!",
      responseDate: "2024-03-16",
    },
  ],
};

// Premium Subscription Component
const PremiumSubscription = () => {
  const [selectedPlan, setSelectedPlan] = useState("pro");
  const [showUpgradeModal, setShowUpgradeModal] = useState(false);

  const getPlanColor = (planId) => {
    switch (planId) {
      case "basic":
        return "border-gray-400 text-gray-400";
      case "pro":
        return "border-emerald-400 text-emerald-400";
      case "premium":
        return "border-purple-400 text-purple-400";
      default:
        return "border-gray-400 text-gray-400";
    }
  };

  const getPlanBgColor = (planId) => {
    switch (planId) {
      case "basic":
        return "bg-gray-400/20";
      case "pro":
        return "bg-emerald-400/20";
      case "premium":
        return "bg-purple-400/20";
      default:
        return "bg-gray-400/20";
    }
  };

  return (
    <div className="space-y-6">
      {/* Enhanced Header */}
      <div className="bg-gradient-to-r from-purple-400/10 via-pink-400/10 to-emerald-400/10 rounded-2xl border border-white/10 p-6">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <h2 className="text-3xl font-bold text-white flex items-center gap-3">
              <Crown className="w-8 h-8 text-purple-400" />
              Premium Subscription
            </h2>
            <p className="text-gray-300 mt-2">
              Unlock advanced features and maximize your rental income
            </p>
          </div>
          <div className="flex gap-3">
            <button
              onClick={() => setShowUpgradeModal(true)}
              className="px-6 py-2 bg-purple-400 text-black rounded-xl hover:bg-purple-500 transition-all duration-200 flex items-center gap-2 font-semibold"
            >
              <Crown className="w-4 h-4" />
              Upgrade Plan
            </button>
          </div>
        </div>
      </div>

      {/* Current Plan Status */}
      <div className="bg-white/5 rounded-2xl border border-white/10 p-6">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h3 className="text-xl font-bold text-white">Current Plan</h3>
            <p className="text-gray-400">
              You're currently on the {mockPremiumData.currentPlan.name} plan
            </p>
          </div>
          <span
            className={`px-4 py-2 rounded-full border ${getPlanColor(
              "basic"
            )} ${getPlanBgColor("basic")}`}
          >
            {mockPremiumData.currentPlan.name}
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <h4 className="text-white font-semibold mb-3">Plan Features</h4>
            <ul className="space-y-2">
              {mockPremiumData.currentPlan.features.map((feature, index) => (
                <li
                  key={index}
                  className="flex items-center gap-2 text-gray-300"
                >
                  <Check className="w-4 h-4 text-green-400" />
                  {feature}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-3">Current Usage</h4>
            <div className="space-y-3">
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-gray-400">Listings Used</span>
                  <span className="text-white">
                    {mockPremiumData.usage.listingsUsed}/
                    {mockPremiumData.usage.listingsLimit}
                  </span>
                </div>
                <div className="w-full bg-white/10 rounded-full h-2">
                  <div
                    className="bg-emerald-400 h-2 rounded-full"
                    style={{
                      width: `${
                        (mockPremiumData.usage.listingsUsed /
                          mockPremiumData.usage.listingsLimit) *
                        100
                      }%`,
                    }}
                  />
                </div>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-400">Analytics Views</span>
                <span className="text-white">
                  {mockPremiumData.usage.analyticsViews}
                </span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-400">Support Tickets</span>
                <span className="text-white">
                  {mockPremiumData.usage.supportTickets}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Available Plans */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {mockPremiumData.availablePlans.map((plan) => (
          <div
            key={plan.id}
            className={`relative bg-white/5 rounded-2xl border p-6 hover:scale-105 transition-all duration-300 cursor-pointer ${
              plan.popular
                ? "border-emerald-400/50 bg-emerald-400/5"
                : "border-white/10"
            }`}
            onClick={() => setSelectedPlan(plan.id)}
          >
            {plan.popular && (
              <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                <span className="bg-emerald-400 text-black px-4 py-1 rounded-full text-xs font-semibold">
                  Most Popular
                </span>
              </div>
            )}

            <div className="text-center mb-6">
              <h3 className="text-xl font-bold text-white mb-2">{plan.name}</h3>
              <div className="flex items-center justify-center gap-1">
                <span className="text-3xl font-bold text-white">
                  ${plan.price}
                </span>
                <span className="text-gray-400">/{plan.period}</span>
              </div>
            </div>

            <ul className="space-y-3 mb-6">
              {plan.features.map((feature, index) => (
                <li
                  key={index}
                  className="flex items-center gap-2 text-gray-300 text-sm"
                >
                  <Check className="w-4 h-4 text-emerald-400" />
                  {feature}
                </li>
              ))}
            </ul>

            <button
              className={`w-full py-3 rounded-xl font-semibold transition-all duration-200 ${
                plan.id === "basic"
                  ? "bg-gray-400 text-black cursor-not-allowed"
                  : plan.popular
                  ? "bg-emerald-400 text-black hover:bg-emerald-500"
                  : "bg-white/10 text-white hover:bg-white/20"
              }`}
              disabled={plan.id === "basic"}
            >
              {plan.id === "basic" ? "Current Plan" : "Upgrade to Pro"}
            </button>
          </div>
        ))}
      </div>

      {/* Plan Comparison */}
      <div className="bg-white/5 rounded-2xl border border-white/10 overflow-hidden">
        <div className="p-6 border-b border-white/10">
          <h3 className="text-xl font-bold text-white">Plan Comparison</h3>
        </div>
        <div className="p-6">
          <div className="grid grid-cols-4 gap-4 text-sm">
            <div className="font-semibold text-white">Feature</div>
            <div className="text-center font-semibold text-gray-400">Basic</div>
            <div className="text-center font-semibold text-emerald-400">
              Pro
            </div>
            <div className="text-center font-semibold text-purple-400">
              Premium
            </div>

            <div className="text-gray-300">Active Listings</div>
            <div className="text-center text-gray-400">5</div>
            <div className="text-center text-emerald-400">20</div>
            <div className="text-center text-purple-400">Unlimited</div>

            <div className="text-gray-300">Platform Fee</div>
            <div className="text-center text-gray-400">2%</div>
            <div className="text-center text-emerald-400">1.5%</div>
            <div className="text-center text-purple-400">1%</div>

            <div className="text-gray-300">Analytics</div>
            <div className="text-center text-gray-400">Basic</div>
            <div className="text-center text-emerald-400">Advanced</div>
            <div className="text-center text-purple-400">Premium</div>

            <div className="text-gray-300">Support</div>
            <div className="text-center text-gray-400">Standard</div>
            <div className="text-center text-emerald-400">Priority</div>
            <div className="text-center text-purple-400">24/7 Priority</div>

            <div className="text-gray-300">Featured Listings</div>
            <div className="text-center text-gray-400">✗</div>
            <div className="text-center text-emerald-400">✓</div>
            <div className="text-center text-purple-400">✓</div>

            <div className="text-gray-300">API Access</div>
            <div className="text-center text-gray-400">✗</div>
            <div className="text-center text-gray-400">✗</div>
            <div className="text-center text-purple-400">✓</div>
          </div>
        </div>
      </div>

      {/* Upgrade Modal */}
      {showUpgradeModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-gray-900 rounded-2xl border border-white/10 max-w-md w-full">
            <div className="p-6 border-b border-white/10">
              <div className="flex items-center justify-between">
                <h3 className="text-xl font-bold text-white">Upgrade Plan</h3>
                <button
                  onClick={() => setShowUpgradeModal(false)}
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>
            <div className="p-6 space-y-6">
              <div>
                <label className="text-gray-400 text-sm">Select Plan</label>
                <select
                  value={selectedPlan}
                  onChange={(e) => setSelectedPlan(e.target.value)}
                  className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white focus:outline-none focus:border-purple-400 transition-colors"
                >
                  <option value="pro">Pro - $19.99/month</option>
                  <option value="premium">Premium - $39.99/month</option>
                </select>
              </div>
              <div>
                <label className="text-gray-400 text-sm">Payment Method</label>
                <select className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white focus:outline-none focus:border-purple-400 transition-colors">
                  <option value="">Select payment method</option>
                  <option value="card">Credit/Debit Card</option>
                  <option value="paypal">PayPal</option>
                </select>
              </div>
              <div className="flex space-x-3">
                <button className="flex-1 px-4 py-2 bg-purple-400 text-black rounded-lg hover:bg-purple-500 transition-colors font-semibold">
                  Upgrade Now
                </button>
                <button
                  onClick={() => setShowUpgradeModal(false)}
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

// Favorites Component
const Favorites = () => {
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [viewMode, setViewMode] = useState("grid");
  const [selectedItem, setSelectedItem] = useState(null);

  const filteredFavorites =
    selectedCategory === "all"
      ? mockFavoritesData.favorites
      : mockFavoritesData.favorites.filter(
          (item) =>
            item.category.toLowerCase() === selectedCategory.toLowerCase()
        );

  const getCategoryColor = (category) => {
    switch (category.toLowerCase()) {
      case "electronics":
        return "bg-blue-400/20 text-blue-400 border-blue-400/30";
      case "sports":
        return "bg-green-400/20 text-green-400 border-green-400/30";
      case "tools":
        return "bg-yellow-400/20 text-yellow-400 border-yellow-400/30";
      case "vehicles":
        return "bg-purple-400/20 text-purple-400 border-purple-400/30";
      default:
        return "bg-gray-400/20 text-gray-400 border-gray-400/30";
    }
  };

  return (
    <div className="space-y-6">
      {/* Enhanced Header */}
      <div className="bg-gradient-to-r from-pink-400/10 via-red-400/10 to-orange-400/10 rounded-2xl border border-white/10 p-6">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <h2 className="text-3xl font-bold text-white flex items-center gap-3">
              <Heart className="w-8 h-8 text-pink-400" />
              My Favorites
            </h2>
            <p className="text-gray-300 mt-2">
              Save and organize your favorite rental items
            </p>
          </div>
          <div className="flex gap-3">
            <div className="hidden md:flex bg-white/10 rounded-xl p-1">
              <button
                onClick={() => setViewMode("grid")}
                className={`p-2 rounded-lg transition-all ${
                  viewMode === "grid"
                    ? "bg-pink-400 text-black"
                    : "text-gray-400 hover:text-white"
                }`}
              >
                <Grid className="w-5 h-5" />
              </button>
              <button
                onClick={() => setViewMode("list")}
                className={`p-2 rounded-lg transition-all ${
                  viewMode === "list"
                    ? "bg-pink-400 text-black"
                    : "text-gray-400 hover:text-white"
                }`}
              >
                <List className="w-5 h-5" />
              </button>
            </div>
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="px-4 py-2 rounded-xl bg-white/10 border border-white/20 text-white focus:outline-none focus:border-pink-400"
            >
              <option value="all">All Categories</option>
              {mockFavoritesData.categories.map((category) => (
                <option key={category.name} value={category.name}>
                  {category.name} ({category.count})
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-gradient-to-br from-pink-400/20 to-pink-600/20 rounded-2xl border border-pink-400/30 p-6 hover:scale-105 transition-all duration-300">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-pink-400 text-sm font-medium">
                Total Favorites
              </p>
              <p className="text-3xl font-bold text-white">
                {mockFavoritesData.totalFavorites}
              </p>
              <p className="text-pink-400 text-sm flex items-center gap-1">
                <Heart className="w-4 h-4" />
                Saved items
              </p>
            </div>
            <div className="w-12 h-12 bg-pink-400/20 rounded-xl flex items-center justify-center">
              <Heart className="w-6 h-6 text-pink-400" />
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-br from-blue-400/20 to-blue-600/20 rounded-2xl border border-blue-400/30 p-6 hover:scale-105 transition-all duration-300">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-blue-400 text-sm font-medium">Electronics</p>
              <p className="text-3xl font-bold text-white">
                {mockFavoritesData.categories.find(
                  (c) => c.name === "Electronics"
                )?.count || 0}
              </p>
              <p className="text-blue-400 text-sm flex items-center gap-1">
                <Package className="w-4 h-4" />
                Tech items
              </p>
            </div>
            <div className="w-12 h-12 bg-blue-400/20 rounded-xl flex items-center justify-center">
              <Package className="w-6 h-6 text-blue-400" />
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-br from-green-400/20 to-green-600/20 rounded-2xl border border-green-400/30 p-6 hover:scale-105 transition-all duration-300">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-green-400 text-sm font-medium">Sports</p>
              <p className="text-3xl font-bold text-white">
                {mockFavoritesData.categories.find((c) => c.name === "Sports")
                  ?.count || 0}
              </p>
              <p className="text-green-400 text-sm flex items-center gap-1">
                <Activity className="w-4 h-4" />
                Outdoor gear
              </p>
            </div>
            <div className="w-12 h-12 bg-green-400/20 rounded-xl flex items-center justify-center">
              <Activity className="w-6 h-6 text-green-400" />
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-br from-purple-400/20 to-purple-600/20 rounded-2xl border border-purple-400/30 p-6 hover:scale-105 transition-all duration-300">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-purple-400 text-sm font-medium">Other</p>
              <p className="text-3xl font-bold text-white">
                {mockFavoritesData.categories
                  .filter((c) => !["Electronics", "Sports"].includes(c.name))
                  .reduce((sum, c) => sum + c.count, 0)}
              </p>
              <p className="text-purple-400 text-sm flex items-center gap-1">
                <Tag className="w-4 h-4" />
                Tools & Vehicles
              </p>
            </div>
            <div className="w-12 h-12 bg-purple-400/20 rounded-xl flex items-center justify-center">
              <Tag className="w-6 h-6 text-purple-400" />
            </div>
          </div>
        </div>
      </div>

      {/* Favorites Grid/List View */}
      <div className="bg-white/5 rounded-2xl border border-white/10 overflow-hidden">
        <div className="p-6">
          {viewMode === "grid" ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredFavorites.map((item) => (
                <div
                  key={item.id}
                  className="bg-white/5 rounded-2xl border border-white/10 p-6 hover:border-pink-400/30 transition-all duration-300 cursor-pointer group"
                  onClick={() => setSelectedItem(item)}
                >
                  <div className="relative mb-4">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-48 object-cover rounded-xl"
                    />
                    <button className="absolute top-2 right-2 p-2 bg-red-500 text-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity">
                      <Heart className="w-4 h-4 fill-current" />
                    </button>
                    <span
                      className={`absolute top-2 left-2 inline-flex px-2 py-1 text-xs font-semibold rounded-full border ${getCategoryColor(
                        item.category
                      )}`}
                    >
                      {item.category}
                    </span>
                  </div>

                  <div className="space-y-3">
                    <h3 className="text-white font-semibold text-lg">
                      {item.title}
                    </h3>
                    <div className="flex items-center justify-between">
                      <span className="text-pink-400 font-semibold">
                        ${item.price}/{item.priceUnit}
                      </span>
                      <div className="flex items-center gap-1">
                        <Star className="w-4 h-4 text-yellow-400 fill-current" />
                        <span className="text-white text-sm">
                          {item.rating}
                        </span>
                        <span className="text-gray-400 text-sm">
                          ({item.reviews})
                        </span>
                      </div>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-400">Owner</span>
                      <span className="text-white">{item.owner}</span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-400">Location</span>
                      <span className="text-blue-400">{item.location}</span>
                    </div>
                  </div>

                  <div className="mt-4 pt-4 border-t border-white/10">
                    <div className="flex items-center justify-between">
                      <span className="text-gray-400 text-sm">Added</span>
                      <span className="text-gray-300 text-sm">
                        {item.addedDate}
                      </span>
                    </div>
                    <div className="mt-2 flex items-center justify-between">
                      <span
                        className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full border ${
                          item.availability === "Now"
                            ? "bg-green-400/20 text-green-400 border-green-400/30"
                            : "bg-yellow-400/20 text-yellow-400 border-yellow-400/30"
                        }`}
                      >
                        {item.availability}
                      </span>
                      <button className="px-4 py-2 bg-pink-400 text-black rounded-lg hover:bg-pink-500 transition-colors text-sm font-medium">
                        Rent Now
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="space-y-4">
              {filteredFavorites.map((item) => (
                <div
                  key={item.id}
                  className="bg-white/5 rounded-2xl border border-white/10 p-6 hover:border-pink-400/30 transition-all duration-300 cursor-pointer group"
                  onClick={() => setSelectedItem(item)}
                >
                  <div className="flex items-center gap-4">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-20 h-20 object-cover rounded-xl"
                    />
                    <div className="flex-1">
                      <h3 className="text-white font-semibold text-lg">
                        {item.title}
                      </h3>
                      <p className="text-gray-400 text-sm">
                        Owner: {item.owner} • Location: {item.location}
                      </p>
                      <div className="flex items-center gap-4 mt-2">
                        <span className="text-pink-400 font-semibold">
                          ${item.price}/{item.priceUnit}
                        </span>
                        <div className="flex items-center gap-1">
                          <Star className="w-4 h-4 text-yellow-400 fill-current" />
                          <span className="text-white text-sm">
                            {item.rating}
                          </span>
                        </div>
                        <span
                          className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full border ${getCategoryColor(
                            item.category
                          )}`}
                        >
                          {item.category}
                        </span>
                      </div>
                    </div>
                    <div className="text-right">
                      <span
                        className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full border ${
                          item.availability === "Now"
                            ? "bg-green-400/20 text-green-400 border-green-400/30"
                            : "bg-yellow-400/20 text-yellow-400 border-yellow-400/30"
                        }`}
                      >
                        {item.availability}
                      </span>
                      <button className="mt-2 px-4 py-2 bg-pink-400 text-black rounded-lg hover:bg-pink-500 transition-colors text-sm font-medium">
                        Rent Now
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Item Detail Modal */}
      {selectedItem && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-gray-900 rounded-2xl border border-white/10 max-w-4xl w-full max-h-[80vh] overflow-y-auto">
            <div className="p-6 border-b border-white/10">
              <div className="flex items-center justify-between">
                <h3 className="text-xl font-bold text-white flex items-center gap-2">
                  <Heart className="w-5 h-5 text-pink-400" />
                  {selectedItem.title}
                </h3>
                <button
                  onClick={() => setSelectedItem(null)}
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>
            <div className="p-6 space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <img
                    src={selectedItem.image}
                    alt={selectedItem.title}
                    className="w-full h-64 object-cover rounded-xl"
                  />
                </div>
                <div className="space-y-4">
                  <div>
                    <label className="text-gray-400 text-sm">Title</label>
                    <p className="text-white font-medium text-lg">
                      {selectedItem.title}
                    </p>
                  </div>
                  <div>
                    <label className="text-gray-400 text-sm">Category</label>
                    <span
                      className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full border ${getCategoryColor(
                        selectedItem.category
                      )}`}
                    >
                      {selectedItem.category}
                    </span>
                  </div>
                  <div>
                    <label className="text-gray-400 text-sm">Price</label>
                    <p className="text-pink-400 font-semibold text-lg">
                      ${selectedItem.price}/{selectedItem.priceUnit}
                    </p>
                  </div>
                  <div>
                    <label className="text-gray-400 text-sm">Rating</label>
                    <div className="flex items-center gap-2">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`w-4 h-4 ${
                            i < selectedItem.rating
                              ? "text-yellow-400 fill-current"
                              : "text-gray-600"
                          }`}
                        />
                      ))}
                      <span className="text-white ml-2">
                        {selectedItem.rating}/5
                      </span>
                      <span className="text-gray-400">
                        ({selectedItem.reviews} reviews)
                      </span>
                    </div>
                  </div>
                  <div>
                    <label className="text-gray-400 text-sm">Owner</label>
                    <p className="text-white">{selectedItem.owner}</p>
                  </div>
                  <div>
                    <label className="text-gray-400 text-sm">Location</label>
                    <p className="text-blue-400">{selectedItem.location}</p>
                  </div>
                  <div>
                    <label className="text-gray-400 text-sm">
                      Availability
                    </label>
                    <span
                      className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full border ${
                        selectedItem.availability === "Now"
                          ? "bg-green-400/20 text-green-400 border-green-400/30"
                          : "bg-yellow-400/20 text-yellow-400 border-yellow-400/30"
                      }`}
                    >
                      {selectedItem.availability}
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex space-x-3">
                <button className="flex-1 px-4 py-2 bg-pink-400 text-black rounded-lg hover:bg-pink-500 transition-colors font-semibold">
                  Rent Now
                </button>
                <button className="flex-1 px-4 py-2 bg-red-400 text-white rounded-lg hover:bg-red-500 transition-colors font-semibold">
                  Remove from Favorites
                </button>
                <button
                  onClick={() => setSelectedItem(null)}
                  className="px-4 py-2 bg-gray-400 text-white rounded-lg hover:bg-gray-500 transition-colors font-semibold"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

// Reviews Component
const Reviews = () => {
  const [selectedReview, setSelectedReview] = useState(null);
  const [filter, setFilter] = useState("all");
  const [showResponseModal, setShowResponseModal] = useState(false);

  const filteredReviews =
    filter === "all"
      ? mockReviewsData.reviews
      : mockReviewsData.reviews.filter((review) => {
          if (filter === "with-response") return review.response;
          if (filter === "without-response") return !review.response;
          return true;
        });

  const getRatingColor = (rating) => {
    if (rating >= 4.5) return "text-green-400";
    if (rating >= 4) return "text-yellow-400";
    if (rating >= 3) return "text-orange-400";
    return "text-red-400";
  };

  return (
    <div className="space-y-6">
      {/* Enhanced Header */}
      <div className="bg-gradient-to-r from-yellow-400/10 via-orange-400/10 to-red-400/10 rounded-2xl border border-white/10 p-6">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <h2 className="text-3xl font-bold text-white flex items-center gap-3">
              <Star className="w-8 h-8 text-yellow-400" />
              Reviews & Ratings
            </h2>
            <p className="text-gray-300 mt-2">
              Manage and respond to customer reviews
            </p>
          </div>
          <div className="flex gap-3">
            <select
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
              className="px-4 py-2 rounded-xl bg-white/10 border border-white/20 text-white focus:outline-none focus:border-yellow-400"
            >
              <option value="all">All Reviews</option>
              <option value="with-response">With Response</option>
              <option value="without-response">Without Response</option>
            </select>
            <button className="px-6 py-2 bg-yellow-400 text-black rounded-xl hover:bg-yellow-500 transition-all duration-200 flex items-center gap-2 font-semibold">
              <Download className="w-4 h-4" />
              Export
            </button>
          </div>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-gradient-to-br from-yellow-400/20 to-yellow-600/20 rounded-2xl border border-yellow-400/30 p-6 hover:scale-105 transition-all duration-300">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-yellow-400 text-sm font-medium">
                Total Reviews
              </p>
              <p className="text-3xl font-bold text-white">
                {mockReviewsData.totalReviews}
              </p>
              <p className="text-yellow-400 text-sm flex items-center gap-1">
                <Star className="w-4 h-4" />
                Customer feedback
              </p>
            </div>
            <div className="w-12 h-12 bg-yellow-400/20 rounded-xl flex items-center justify-center">
              <Star className="w-6 h-6 text-yellow-400" />
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-br from-green-400/20 to-green-600/20 rounded-2xl border border-green-400/30 p-6 hover:scale-105 transition-all duration-300">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-green-400 text-sm font-medium">
                Average Rating
              </p>
              <p
                className={`text-3xl font-bold ${getRatingColor(
                  mockReviewsData.averageRating
                )}`}
              >
                {mockReviewsData.averageRating}
              </p>
              <p className="text-green-400 text-sm flex items-center gap-1">
                <TrendingUp className="w-4 h-4" />
                Out of 5 stars
              </p>
            </div>
            <div className="w-12 h-12 bg-green-400/20 rounded-xl flex items-center justify-center">
              <TrendingUp className="w-6 h-6 text-green-400" />
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-br from-blue-400/20 to-blue-600/20 rounded-2xl border border-blue-400/30 p-6 hover:scale-105 transition-all duration-300">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-blue-400 text-sm font-medium">With Response</p>
              <p className="text-3xl font-bold text-white">
                {mockReviewsData.reviews.filter((r) => r.response).length}
              </p>
              <p className="text-blue-400 text-sm flex items-center gap-1">
                <MessageSquare className="w-4 h-4" />
                Replied to
              </p>
            </div>
            <div className="w-12 h-12 bg-blue-400/20 rounded-xl flex items-center justify-center">
              <MessageSquare className="w-6 h-6 text-blue-400" />
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-br from-purple-400/20 to-purple-600/20 rounded-2xl border border-purple-400/30 p-6 hover:scale-105 transition-all duration-300">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-purple-400 text-sm font-medium">
                Pending Response
              </p>
              <p className="text-3xl font-bold text-white">
                {mockReviewsData.reviews.filter((r) => !r.response).length}
              </p>
              <p className="text-purple-400 text-sm flex items-center gap-1">
                <Clock className="w-4 h-4" />
                Need reply
              </p>
            </div>
            <div className="w-12 h-12 bg-purple-400/20 rounded-xl flex items-center justify-center">
              <Clock className="w-6 h-6 text-purple-400" />
            </div>
          </div>
        </div>
      </div>

      {/* Rating Breakdown */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white/5 rounded-2xl border border-white/10 p-6">
          <h3 className="text-xl font-bold text-white mb-4">
            Rating Breakdown
          </h3>
          <div className="space-y-3">
            {mockReviewsData.ratingBreakdown.map((rating) => (
              <div key={rating.stars} className="flex items-center gap-3">
                <div className="flex items-center gap-2 w-16">
                  <span className="text-gray-400 text-sm">
                    {rating.stars} stars
                  </span>
                </div>
                <div className="flex-1 bg-white/10 rounded-full h-2">
                  <div
                    className="bg-yellow-400 h-2 rounded-full"
                    style={{ width: `${rating.percentage}%` }}
                  />
                </div>
                <span className="text-white text-sm w-12 text-right">
                  {rating.count}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white/5 rounded-2xl border border-white/10 p-6">
          <h3 className="text-xl font-bold text-white mb-4">Recent Activity</h3>
          <div className="space-y-4">
            <div className="flex items-center gap-3 p-3 bg-white/5 rounded-xl">
              <div className="w-8 h-8 bg-green-400/20 rounded-lg flex items-center justify-center">
                <Star className="w-4 h-4 text-green-400" />
              </div>
              <div>
                <p className="text-white text-sm">New 5-star review</p>
                <p className="text-gray-400 text-xs">MacBook Pro 16" M2</p>
              </div>
              <span className="text-gray-400 text-xs ml-auto">2 hours ago</span>
            </div>
            <div className="flex items-center gap-3 p-3 bg-white/5 rounded-xl">
              <div className="w-8 h-8 bg-blue-400/20 rounded-lg flex items-center justify-center">
                <MessageSquare className="w-4 h-4 text-blue-400" />
              </div>
              <div>
                <p className="text-white text-sm">Response added</p>
                <p className="text-gray-400 text-xs">DJI Drone Pro</p>
              </div>
              <span className="text-gray-400 text-xs ml-auto">1 day ago</span>
            </div>
            <div className="flex items-center gap-3 p-3 bg-white/5 rounded-xl">
              <div className="w-8 h-8 bg-yellow-400/20 rounded-lg flex items-center justify-center">
                <Star className="w-4 h-4 text-yellow-400" />
              </div>
              <div>
                <p className="text-white text-sm">New 4-star review</p>
                <p className="text-gray-400 text-xs">Mountain Bike Trail</p>
              </div>
              <span className="text-gray-400 text-xs ml-auto">3 days ago</span>
            </div>
          </div>
        </div>
      </div>

      {/* Reviews List */}
      <div className="bg-white/5 rounded-2xl border border-white/10 overflow-hidden">
        <div className="p-6 border-b border-white/10">
          <h3 className="text-xl font-bold text-white">All Reviews</h3>
        </div>
        <div className="p-6">
          <div className="space-y-4">
            {filteredReviews.map((review) => (
              <div
                key={review.id}
                className="bg-white/5 rounded-2xl border border-white/10 p-6 hover:border-yellow-400/30 transition-all duration-300 cursor-pointer"
                onClick={() => setSelectedReview(review)}
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-yellow-400/20 rounded-xl flex items-center justify-center">
                      <Star className="w-5 h-5 text-yellow-400" />
                    </div>
                    <div>
                      <h4 className="text-white font-semibold">
                        {review.item}
                      </h4>
                      <p className="text-gray-400 text-sm">
                        Rented by {review.renter}
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="flex items-center gap-1 mb-1">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`w-4 h-4 ${
                            i < review.rating
                              ? "text-yellow-400 fill-current"
                              : "text-gray-600"
                          }`}
                        />
                      ))}
                      <span className="text-white ml-2">{review.rating}/5</span>
                    </div>
                    <span className="text-gray-400 text-sm">{review.date}</span>
                  </div>
                </div>

                <div className="mb-4">
                  <p className="text-gray-300">{review.review}</p>
                </div>

                {review.response && (
                  <div className="bg-blue-400/10 border border-blue-400/30 rounded-xl p-4">
                    <div className="flex items-center gap-2 mb-2">
                      <MessageSquare className="w-4 h-4 text-blue-400" />
                      <span className="text-blue-400 font-semibold text-sm">
                        Your Response
                      </span>
                      <span className="text-gray-400 text-xs">
                        {review.responseDate}
                      </span>
                    </div>
                    <p className="text-gray-300 text-sm">{review.response}</p>
                  </div>
                )}

                {!review.response && (
                  <div className="flex justify-end">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelectedReview(review);
                        setShowResponseModal(true);
                      }}
                      className="px-4 py-2 bg-yellow-400 text-black rounded-lg hover:bg-yellow-500 transition-colors text-sm font-medium"
                    >
                      Add Response
                    </button>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Review Detail Modal */}
      {selectedReview && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-gray-900 rounded-2xl border border-white/10 max-w-2xl w-full max-h-[80vh] overflow-y-auto">
            <div className="p-6 border-b border-white/10">
              <div className="flex items-center justify-between">
                <h3 className="text-xl font-bold text-white flex items-center gap-2">
                  <Star className="w-5 h-5 text-yellow-400" />
                  Review Details
                </h3>
                <button
                  onClick={() => setSelectedReview(null)}
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>
            <div className="p-6 space-y-6">
              <div>
                <label className="text-gray-400 text-sm">Item</label>
                <p className="text-white font-medium">{selectedReview.item}</p>
              </div>
              <div>
                <label className="text-gray-400 text-sm">Renter</label>
                <p className="text-white">{selectedReview.renter}</p>
              </div>
              <div>
                <label className="text-gray-400 text-sm">Rating</label>
                <div className="flex items-center gap-2">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`w-5 h-5 ${
                        i < selectedReview.rating
                          ? "text-yellow-400 fill-current"
                          : "text-gray-600"
                      }`}
                    />
                  ))}
                  <span className="text-white ml-2">
                    {selectedReview.rating}/5
                  </span>
                </div>
              </div>
              <div>
                <label className="text-gray-400 text-sm">Review</label>
                <p className="text-gray-300">{selectedReview.review}</p>
              </div>
              <div>
                <label className="text-gray-400 text-sm">Date</label>
                <p className="text-white">{selectedReview.date}</p>
              </div>

              {selectedReview.response ? (
                <div>
                  <label className="text-gray-400 text-sm">Your Response</label>
                  <div className="bg-blue-400/10 border border-blue-400/30 rounded-xl p-4">
                    <p className="text-gray-300">{selectedReview.response}</p>
                    <p className="text-gray-400 text-xs mt-2">
                      {selectedReview.responseDate}
                    </p>
                  </div>
                </div>
              ) : (
                <div>
                  <label className="text-gray-400 text-sm">Add Response</label>
                  <textarea
                    rows={3}
                    className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white focus:outline-none focus:border-yellow-400 transition-colors resize-none"
                    placeholder="Write your response to this review..."
                  />
                </div>
              )}

              <div className="flex space-x-3">
                {!selectedReview.response && (
                  <button className="flex-1 px-4 py-2 bg-yellow-400 text-black rounded-lg hover:bg-yellow-500 transition-colors font-semibold">
                    Add Response
                  </button>
                )}
                <button
                  onClick={() => setSelectedReview(null)}
                  className="px-4 py-2 bg-gray-400 text-white rounded-lg hover:bg-gray-500 transition-colors font-semibold"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Add Response Modal */}
      {showResponseModal && selectedReview && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-gray-900 rounded-2xl border border-white/10 max-w-md w-full">
            <div className="p-6 border-b border-white/10">
              <div className="flex items-center justify-between">
                <h3 className="text-xl font-bold text-white">Add Response</h3>
                <button
                  onClick={() => {
                    setShowResponseModal(false);
                    setSelectedReview(null);
                  }}
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>
            <div className="p-6 space-y-6">
              <div>
                <label className="text-gray-400 text-sm">Review</label>
                <p className="text-gray-300 text-sm">{selectedReview.review}</p>
              </div>
              <div>
                <label className="text-gray-400 text-sm">Your Response</label>
                <textarea
                  rows={4}
                  className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white focus:outline-none focus:border-yellow-400 transition-colors resize-none"
                  placeholder="Write your response to this review..."
                />
              </div>
              <div className="flex space-x-3">
                <button className="flex-1 px-4 py-2 bg-yellow-400 text-black rounded-lg hover:bg-yellow-500 transition-colors font-semibold">
                  Add Response
                </button>
                <button
                  onClick={() => {
                    setShowResponseModal(false);
                    setSelectedReview(null);
                  }}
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

// Mock data for messages, support, and account settings
const mockMessagesData = {
  totalMessages: 18,
  unreadCount: 5,
  conversations: [
    {
      id: 1,
      user: {
        name: "Alex Brown",
        avatar: "https://i.pravatar.cc/150?img=1",
        online: true,
      },
      lastMessage:
        "Thanks for the quick response! I'll pick up the camera tomorrow.",
      timestamp: "2 hours ago",
      unread: true,
      item: 'MacBook Pro 16" M2',
      messages: [
        {
          id: 1,
          sender: "user",
          message:
            "Hi! I'm interested in renting your MacBook Pro. Is it still available?",
          timestamp: "2024-03-20 10:30 AM",
        },
        {
          id: 2,
          sender: "me",
          message: "Yes, it's available! When would you like to pick it up?",
          timestamp: "2024-03-20 10:35 AM",
        },
        {
          id: 3,
          sender: "user",
          message:
            "Thanks for the quick response! I'll pick up the camera tomorrow.",
          timestamp: "2024-03-20 12:45 PM",
        },
      ],
    },
    {
      id: 2,
      user: {
        name: "Sarah Wilson",
        avatar: "https://i.pravatar.cc/150?img=2",
        online: false,
      },
      lastMessage:
        "The drone is in perfect condition. Great rental experience!",
      timestamp: "1 day ago",
      unread: false,
      item: "DJI Drone Pro",
      messages: [
        {
          id: 1,
          sender: "user",
          message:
            "Hi! I'm interested in your drone. Can you tell me more about it?",
          timestamp: "2024-03-18 09:15 AM",
        },
        {
          id: 2,
          sender: "me",
          message:
            "Sure! It's a DJI Drone Pro with 4K camera. Perfect for photography.",
          timestamp: "2024-03-18 09:20 AM",
        },
        {
          id: 3,
          sender: "user",
          message:
            "The drone is in perfect condition. Great rental experience!",
          timestamp: "2024-03-19 03:30 PM",
        },
      ],
    },
    {
      id: 3,
      user: {
        name: "Mike Johnson",
        avatar: "https://i.pravatar.cc/150?img=3",
        online: true,
      },
      lastMessage: "Can you extend the rental for another day?",
      timestamp: "3 days ago",
      unread: true,
      item: "Mountain Bike Trail",
      messages: [
        {
          id: 1,
          sender: "user",
          message: "Hi! I'm interested in your mountain bike.",
          timestamp: "2024-03-15 02:00 PM",
        },
        {
          id: 2,
          sender: "me",
          message: "Great! It's available for the weekend.",
          timestamp: "2024-03-15 02:05 PM",
        },
        {
          id: 3,
          sender: "user",
          message: "Can you extend the rental for another day?",
          timestamp: "2024-03-17 11:20 AM",
        },
      ],
    },
  ],
};

const mockSupportData = {
  categories: [
    { id: "technical", name: "Technical Issues", icon: "Settings", count: 3 },
    { id: "billing", name: "Billing & Payments", icon: "CreditCard", count: 2 },
    { id: "rental", name: "Rental Problems", icon: "Package", count: 4 },
    { id: "account", name: "Account Issues", icon: "User", count: 1 },
    { id: "general", name: "General Support", icon: "HelpCircle", count: 2 },
  ],
  tickets: [
    {
      id: 1,
      title: "Payment not processed",
      category: "billing",
      status: "open",
      priority: "high",
      description:
        "I tried to pay for a rental but the payment didn't go through. Can you help?",
      createdAt: "2024-03-20",
      lastUpdated: "2024-03-20",
      attachments: ["receipt.pdf"],
      messages: [
        {
          id: 1,
          sender: "user",
          message:
            "I tried to pay for a rental but the payment didn't go through. Can you help?",
          timestamp: "2024-03-20 10:30 AM",
        },
        {
          id: 2,
          sender: "support",
          message:
            "Hi! We're looking into this issue. Can you provide your transaction ID?",
          timestamp: "2024-03-20 11:00 AM",
        },
      ],
    },
    {
      id: 2,
      title: "App not loading properly",
      category: "technical",
      status: "in-progress",
      priority: "medium",
      description:
        "The app keeps crashing when I try to browse items. This started happening yesterday.",
      createdAt: "2024-03-19",
      lastUpdated: "2024-03-20",
      attachments: [],
      messages: [
        {
          id: 1,
          sender: "user",
          message:
            "The app keeps crashing when I try to browse items. This started happening yesterday.",
          timestamp: "2024-03-19 02:15 PM",
        },
        {
          id: 2,
          sender: "support",
          message:
            "We're investigating this issue. Can you tell us what device you're using?",
          timestamp: "2024-03-19 03:00 PM",
        },
        {
          id: 3,
          sender: "user",
          message: "I'm using an iPhone 13 with iOS 17.2",
          timestamp: "2024-03-20 09:30 AM",
        },
      ],
    },
  ],
};

const mockAccountData = {
  profile: {
    firstName: "John",
    lastName: "Doe",
    email: "john.doe@example.com",
    phone: "+1 (555) 123-4567",
    avatar: "https://i.pravatar.cc/150?img=4",
    dateOfBirth: "1990-05-15",
    address: {
      street: "123 Main Street",
      city: "San Francisco",
      state: "CA",
      zipCode: "94102",
      country: "United States",
    },
    preferences: {
      notifications: {
        email: true,
        sms: false,
        push: true,
      },
      privacy: {
        profileVisibility: "public",
        showEmail: false,
        showPhone: false,
      },
      language: "English",
      timezone: "America/Los_Angeles",
    },
  },
  security: {
    lastLogin: "2024-03-20 10:30 AM",
    loginHistory: [
      {
        date: "2024-03-20 10:30 AM",
        location: "San Francisco, CA",
        device: "Chrome on Mac",
      },
      {
        date: "2024-03-19 08:15 PM",
        location: "San Francisco, CA",
        device: "Safari on iPhone",
      },
      {
        date: "2024-03-18 02:45 PM",
        location: "San Francisco, CA",
        device: "Chrome on Mac",
      },
    ],
    twoFactorEnabled: true,
    passwordLastChanged: "2024-02-15",
  },
  paymentMethods: [
    {
      id: 1,
      type: "card",
      last4: "4242",
      brand: "Visa",
      expiry: "12/25",
      isDefault: true,
    },
    {
      id: 2,
      type: "card",
      last4: "5555",
      brand: "Mastercard",
      expiry: "08/26",
      isDefault: false,
    },
  ],
};

// Messages Component
const Messages = () => {
  const [selectedConversation, setSelectedConversation] = useState(null);
  const [newMessage, setNewMessage] = useState("");
  const [searchTerm, setSearchTerm] = useState("");

  const filteredConversations = mockMessagesData.conversations.filter(
    (conv) =>
      conv.user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      conv.item.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleSendMessage = () => {
    if (newMessage.trim() && selectedConversation) {
      // In a real app, this would send the message to the backend
      setNewMessage("");
    }
  };

  return (
    <div className="space-y-6">
      {/* Enhanced Header */}
      <div className="bg-gradient-to-r from-blue-400/10 via-indigo-400/10 to-purple-400/10 rounded-2xl border border-white/10 p-6">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <h2 className="text-3xl font-bold text-white flex items-center gap-3">
              <MessageSquare className="w-8 h-8 text-blue-400" />
              Messages
            </h2>
            <p className="text-gray-300 mt-2">
              Communicate with renters and manage conversations
            </p>
          </div>
          <div className="flex gap-3">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search conversations..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 pr-4 py-2 bg-white/10 border border-white/20 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:border-blue-400"
              />
            </div>
            <button className="px-6 py-2 bg-blue-400 text-black rounded-xl hover:bg-blue-500 transition-all duration-200 flex items-center gap-2 font-semibold">
              <Plus className="w-4 h-4" />
              New Message
            </button>
          </div>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-gradient-to-br from-blue-400/20 to-blue-600/20 rounded-2xl border border-blue-400/30 p-6 hover:scale-105 transition-all duration-300">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-blue-400 text-sm font-medium">
                Total Messages
              </p>
              <p className="text-3xl font-bold text-white">
                {mockMessagesData.totalMessages}
              </p>
              <p className="text-blue-400 text-sm flex items-center gap-1">
                <MessageSquare className="w-4 h-4" />
                Conversations
              </p>
            </div>
            <div className="w-12 h-12 bg-blue-400/20 rounded-xl flex items-center justify-center">
              <MessageSquare className="w-6 h-6 text-blue-400" />
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-br from-red-400/20 to-red-600/20 rounded-2xl border border-red-400/30 p-6 hover:scale-105 transition-all duration-300">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-red-400 text-sm font-medium">
                Unread Messages
              </p>
              <p className="text-3xl font-bold text-white">
                {mockMessagesData.unreadCount}
              </p>
              <p className="text-red-400 text-sm flex items-center gap-1">
                <Bell className="w-4 h-4" />
                Need attention
              </p>
            </div>
            <div className="w-12 h-12 bg-red-400/20 rounded-xl flex items-center justify-center">
              <Bell className="w-6 h-6 text-red-400" />
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-br from-green-400/20 to-green-600/20 rounded-2xl border border-green-400/30 p-6 hover:scale-105 transition-all duration-300">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-green-400 text-sm font-medium">
                Active Conversations
              </p>
              <p className="text-3xl font-bold text-white">
                {mockMessagesData.conversations.length}
              </p>
              <p className="text-green-400 text-sm flex items-center gap-1">
                <Users className="w-4 h-4" />
                Ongoing chats
              </p>
            </div>
            <div className="w-12 h-12 bg-green-400/20 rounded-xl flex items-center justify-center">
              <Users className="w-6 h-6 text-green-400" />
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-br from-purple-400/20 to-purple-600/20 rounded-2xl border border-purple-400/30 p-6 hover:scale-105 transition-all duration-300">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-purple-400 text-sm font-medium">
                Online Users
              </p>
              <p className="text-3xl font-bold text-white">
                {
                  mockMessagesData.conversations.filter((c) => c.user.online)
                    .length
                }
              </p>
              <p className="text-purple-400 text-sm flex items-center gap-1">
                <Wifi className="w-4 h-4" />
                Currently online
              </p>
            </div>
            <div className="w-12 h-12 bg-purple-400/20 rounded-xl flex items-center justify-center">
              <Wifi className="w-6 h-6 text-purple-400" />
            </div>
          </div>
        </div>
      </div>

      {/* Messages Interface */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Conversations List */}
        <div className="lg:col-span-1 bg-white/5 rounded-2xl border border-white/10 overflow-hidden">
          <div className="p-4 border-b border-white/10">
            <h3 className="text-lg font-bold text-white">Conversations</h3>
          </div>
          <div className="max-h-96 overflow-y-auto">
            {filteredConversations.map((conversation) => (
              <div
                key={conversation.id}
                className={`p-4 border-b border-white/10 cursor-pointer transition-all duration-200 hover:bg-white/5 ${
                  selectedConversation?.id === conversation.id
                    ? "bg-blue-400/10 border-blue-400/30"
                    : ""
                }`}
                onClick={() => setSelectedConversation(conversation)}
              >
                <div className="flex items-center gap-3">
                  <div className="relative">
                    <img
                      src={conversation.user.avatar}
                      alt={conversation.user.name}
                      className="w-12 h-12 rounded-full object-cover"
                    />
                    {conversation.user.online && (
                      <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-400 rounded-full border-2 border-gray-900" />
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between">
                      <h4 className="text-white font-semibold truncate">
                        {conversation.user.name}
                      </h4>
                      <span className="text-gray-400 text-xs">
                        {conversation.timestamp}
                      </span>
                    </div>
                    <p className="text-gray-400 text-sm truncate">
                      {conversation.item}
                    </p>
                    <p
                      className={`text-sm truncate ${
                        conversation.unread
                          ? "text-white font-medium"
                          : "text-gray-400"
                      }`}
                    >
                      {conversation.lastMessage}
                    </p>
                  </div>
                  {conversation.unread && (
                    <div className="w-3 h-3 bg-blue-400 rounded-full" />
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Chat Area */}
        <div className="lg:col-span-2 bg-white/5 rounded-2xl border border-white/10 overflow-hidden">
          {selectedConversation ? (
            <>
              {/* Chat Header */}
              <div className="p-4 border-b border-white/10 bg-white/5">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="relative">
                      <img
                        src={selectedConversation.user.avatar}
                        alt={selectedConversation.user.name}
                        className="w-10 h-10 rounded-full object-cover"
                      />
                      {selectedConversation.user.online && (
                        <div className="absolute -bottom-1 -right-1 w-3 h-3 bg-green-400 rounded-full border-2 border-gray-900" />
                      )}
                    </div>
                    <div>
                      <h3 className="text-white font-semibold">
                        {selectedConversation.user.name}
                      </h3>
                      <p className="text-gray-400 text-sm">
                        {selectedConversation.item}
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <button className="p-2 text-gray-400 hover:text-white transition-colors">
                      <Phone className="w-4 h-4" />
                    </button>
                    <button className="p-2 text-gray-400 hover:text-white transition-colors">
                      <Video className="w-4 h-4" />
                    </button>
                    <button className="p-2 text-gray-400 hover:text-white transition-colors">
                      <MoreHorizontal className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>

              {/* Messages */}
              <div className="h-96 overflow-y-auto p-4 space-y-4">
                {selectedConversation.messages.map((message) => (
                  <div
                    key={message.id}
                    className={`flex ${
                      message.sender === "me" ? "justify-end" : "justify-start"
                    }`}
                  >
                    <div
                      className={`max-w-xs lg:max-w-md px-4 py-2 rounded-2xl ${
                        message.sender === "me"
                          ? "bg-blue-400 text-black"
                          : "bg-white/10 text-white"
                      }`}
                    >
                      <p className="text-sm">{message.message}</p>
                      <p
                        className={`text-xs mt-1 ${
                          message.sender === "me"
                            ? "text-blue-900"
                            : "text-gray-400"
                        }`}
                      >
                        {message.timestamp}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Message Input */}
              <div className="p-4 border-t border-white/10">
                <div className="flex gap-3">
                  <input
                    type="text"
                    placeholder="Type your message..."
                    value={newMessage}
                    onChange={(e) => setNewMessage(e.target.value)}
                    onKeyPress={(e) => e.key === "Enter" && handleSendMessage()}
                    className="flex-1 px-4 py-2 bg-white/10 border border-white/20 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:border-blue-400"
                  />
                  <button
                    onClick={handleSendMessage}
                    disabled={!newMessage.trim()}
                    className="px-4 py-2 bg-blue-400 text-black rounded-xl hover:bg-blue-500 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <Send className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </>
          ) : (
            <div className="h-96 flex items-center justify-center">
              <div className="text-center">
                <MessageSquare className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                <h3 className="text-white text-lg font-semibold mb-2">
                  Select a conversation
                </h3>
                <p className="text-gray-400">
                  Choose a conversation from the list to start messaging
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

// Support Component (Report Problem)
const Support = () => {
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [selectedTicket, setSelectedTicket] = useState(null);
  const [showNewTicketModal, setShowNewTicketModal] = useState(false);
  const [newTicket, setNewTicket] = useState({
    title: "",
    category: "",
    priority: "medium",
    description: "",
  });

  const filteredTickets =
    selectedCategory === "all"
      ? mockSupportData.tickets
      : mockSupportData.tickets.filter(
          (ticket) => ticket.category === selectedCategory
        );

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

  const handleCreateTicket = () => {
    // In a real app, this would create a ticket in the backend
    setShowNewTicketModal(false);
    setNewTicket({
      title: "",
      category: "",
      priority: "medium",
      description: "",
    });
  };

  return (
    <div className="space-y-6">
      {/* Enhanced Header */}
      <div className="bg-gradient-to-r from-orange-400/10 via-red-400/10 to-pink-400/10 rounded-2xl border border-white/10 p-6">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <h2 className="text-3xl font-bold text-white flex items-center gap-3">
              <HelpCircle className="w-8 h-8 text-orange-400" />
              Support Center
            </h2>
            <p className="text-gray-300 mt-2">
              Get help and report issues with your rental experience
            </p>
          </div>
          <div className="flex gap-3">
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="px-4 py-2 rounded-xl bg-white/10 border border-white/20 text-white focus:outline-none focus:border-orange-400"
            >
              <option value="all">All Categories</option>
              {mockSupportData.categories.map((category) => (
                <option key={category.id} value={category.id}>
                  {category.name} ({category.count})
                </option>
              ))}
            </select>
            <button
              onClick={() => setShowNewTicketModal(true)}
              className="px-6 py-2 bg-orange-400 text-black rounded-xl hover:bg-orange-500 transition-all duration-200 flex items-center gap-2 font-semibold"
            >
              <Plus className="w-4 h-4" />
              New Ticket
            </button>
          </div>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-gradient-to-br from-orange-400/20 to-orange-600/20 rounded-2xl border border-orange-400/30 p-6 hover:scale-105 transition-all duration-300">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-orange-400 text-sm font-medium">
                Total Tickets
              </p>
              <p className="text-3xl font-bold text-white">
                {mockSupportData.tickets.length}
              </p>
              <p className="text-orange-400 text-sm flex items-center gap-1">
                <HelpCircle className="w-4 h-4" />
                Support requests
              </p>
            </div>
            <div className="w-12 h-12 bg-orange-400/20 rounded-xl flex items-center justify-center">
              <HelpCircle className="w-6 h-6 text-orange-400" />
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-br from-red-400/20 to-red-600/20 rounded-2xl border border-red-400/30 p-6 hover:scale-105 transition-all duration-300">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-red-400 text-sm font-medium">Open Tickets</p>
              <p className="text-3xl font-bold text-white">
                {
                  mockSupportData.tickets.filter((t) => t.status === "open")
                    .length
                }
              </p>
              <p className="text-red-400 text-sm flex items-center gap-1">
                <AlertCircle className="w-4 h-4" />
                Need attention
              </p>
            </div>
            <div className="w-12 h-12 bg-red-400/20 rounded-xl flex items-center justify-center">
              <AlertCircle className="w-6 h-6 text-red-400" />
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-br from-yellow-400/20 to-yellow-600/20 rounded-2xl border border-yellow-400/30 p-6 hover:scale-105 transition-all duration-300">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-yellow-400 text-sm font-medium">In Progress</p>
              <p className="text-3xl font-bold text-white">
                {
                  mockSupportData.tickets.filter(
                    (t) => t.status === "in-progress"
                  ).length
                }
              </p>
              <p className="text-yellow-400 text-sm flex items-center gap-1">
                <Clock className="w-4 h-4" />
                Being worked on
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
              <p className="text-green-400 text-sm font-medium">Resolved</p>
              <p className="text-3xl font-bold text-white">
                {
                  mockSupportData.tickets.filter((t) => t.status === "resolved")
                    .length
                }
              </p>
              <p className="text-green-400 text-sm flex items-center gap-1">
                <CheckCircle className="w-4 h-4" />
                Completed
              </p>
            </div>
            <div className="w-12 h-12 bg-green-400/20 rounded-xl flex items-center justify-center">
              <CheckCircle className="w-6 h-6 text-green-400" />
            </div>
          </div>
        </div>
      </div>

      {/* Support Categories */}
      <div className="bg-white/5 rounded-2xl border border-white/10 p-6">
        <h3 className="text-xl font-bold text-white mb-4">
          Support Categories
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {mockSupportData.categories.map((category) => (
            <div
              key={category.id}
              className="bg-white/5 rounded-xl border border-white/10 p-4 hover:border-orange-400/30 transition-all duration-300 cursor-pointer"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-orange-400/20 rounded-lg flex items-center justify-center">
                  <Settings className="w-5 h-5 text-orange-400" />
                </div>
                <div>
                  <h4 className="text-white font-semibold">{category.name}</h4>
                  <p className="text-gray-400 text-sm">
                    {category.count} tickets
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Tickets List */}
      <div className="bg-white/5 rounded-2xl border border-white/10 overflow-hidden">
        <div className="p-6 border-b border-white/10">
          <h3 className="text-xl font-bold text-white">Support Tickets</h3>
        </div>
        <div className="p-6">
          <div className="space-y-4">
            {filteredTickets.map((ticket) => (
              <div
                key={ticket.id}
                className="bg-white/5 rounded-2xl border border-white/10 p-6 hover:border-orange-400/30 transition-all duration-300 cursor-pointer"
                onClick={() => setSelectedTicket(ticket)}
              >
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h4 className="text-white font-semibold text-lg">
                      {ticket.title}
                    </h4>
                    <p className="text-gray-400 text-sm">
                      {ticket.description}
                    </p>
                  </div>
                  <div className="flex gap-2">
                    <span
                      className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full border ${getStatusColor(
                        ticket.status
                      )}`}
                    >
                      {ticket.status}
                    </span>
                    <span
                      className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full border ${getPriorityColor(
                        ticket.priority
                      )}`}
                    >
                      {ticket.priority}
                    </span>
                  </div>
                </div>

                <div className="flex items-center justify-between text-sm">
                  <div className="flex items-center gap-4">
                    <span className="text-gray-400">
                      Category:{" "}
                      <span className="text-white">{ticket.category}</span>
                    </span>
                    <span className="text-gray-400">
                      Created:{" "}
                      <span className="text-white">{ticket.createdAt}</span>
                    </span>
                    <span className="text-gray-400">
                      Updated:{" "}
                      <span className="text-white">{ticket.lastUpdated}</span>
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    {ticket.attachments.length > 0 && (
                      <span className="text-blue-400 text-xs flex items-center gap-1">
                        <Paperclip className="w-3 h-3" />
                        {ticket.attachments.length} attachment
                        {ticket.attachments.length > 1 ? "s" : ""}
                      </span>
                    )}
                    <span className="text-gray-400 text-xs">
                      {ticket.messages.length} messages
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Ticket Detail Modal */}
      {selectedTicket && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-gray-900 rounded-2xl border border-white/10 max-w-4xl w-full max-h-[80vh] overflow-y-auto">
            <div className="p-6 border-b border-white/10">
              <div className="flex items-center justify-between">
                <h3 className="text-xl font-bold text-white flex items-center gap-2">
                  <HelpCircle className="w-5 h-5 text-orange-400" />
                  {selectedTicket.title}
                </h3>
                <button
                  onClick={() => setSelectedTicket(null)}
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>
            <div className="p-6 space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="text-gray-400 text-sm">Status</label>
                  <span
                    className={`inline-flex px-3 py-1 text-sm font-semibold rounded-full border ${getStatusColor(
                      selectedTicket.status
                    )}`}
                  >
                    {selectedTicket.status}
                  </span>
                </div>
                <div>
                  <label className="text-gray-400 text-sm">Priority</label>
                  <span
                    className={`inline-flex px-3 py-1 text-sm font-semibold rounded-full border ${getPriorityColor(
                      selectedTicket.priority
                    )}`}
                  >
                    {selectedTicket.priority}
                  </span>
                </div>
                <div>
                  <label className="text-gray-400 text-sm">Category</label>
                  <p className="text-white">{selectedTicket.category}</p>
                </div>
                <div>
                  <label className="text-gray-400 text-sm">Created</label>
                  <p className="text-white">{selectedTicket.createdAt}</p>
                </div>
              </div>

              <div>
                <label className="text-gray-400 text-sm">Description</label>
                <p className="text-gray-300 mt-2">
                  {selectedTicket.description}
                </p>
              </div>

              {selectedTicket.attachments.length > 0 && (
                <div>
                  <label className="text-gray-400 text-sm">Attachments</label>
                  <div className="mt-2 space-y-2">
                    {selectedTicket.attachments.map((attachment, index) => (
                      <div
                        key={index}
                        className="flex items-center gap-2 p-2 bg-white/5 rounded-lg"
                      >
                        <Paperclip className="w-4 h-4 text-blue-400" />
                        <span className="text-white text-sm">{attachment}</span>
                        <button className="ml-auto text-blue-400 hover:text-blue-300">
                          <Download className="w-4 h-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <div>
                <label className="text-gray-400 text-sm">Messages</label>
                <div className="mt-4 space-y-4 max-h-64 overflow-y-auto">
                  {selectedTicket.messages.map((message) => (
                    <div
                      key={message.id}
                      className={`flex ${
                        message.sender === "user"
                          ? "justify-start"
                          : "justify-end"
                      }`}
                    >
                      <div
                        className={`max-w-xs lg:max-w-md px-4 py-2 rounded-2xl ${
                          message.sender === "user"
                            ? "bg-white/10 text-white"
                            : "bg-orange-400 text-black"
                        }`}
                      >
                        <p className="text-sm">{message.message}</p>
                        <p
                          className={`text-xs mt-1 ${
                            message.sender === "user"
                              ? "text-gray-400"
                              : "text-orange-900"
                          }`}
                        >
                          {message.timestamp}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex space-x-3">
                <button className="flex-1 px-4 py-2 bg-orange-400 text-black rounded-lg hover:bg-orange-500 transition-colors font-semibold">
                  Add Message
                </button>
                <button
                  onClick={() => setSelectedTicket(null)}
                  className="px-4 py-2 bg-gray-400 text-white rounded-lg hover:bg-gray-500 transition-colors font-semibold"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* New Ticket Modal */}
      {showNewTicketModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-gray-900 rounded-2xl border border-white/10 max-w-2xl w-full">
            <div className="p-6 border-b border-white/10">
              <div className="flex items-center justify-between">
                <h3 className="text-xl font-bold text-white">
                  Create New Support Ticket
                </h3>
                <button
                  onClick={() => setShowNewTicketModal(false)}
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>
            <div className="p-6 space-y-6">
              <div>
                <label className="text-gray-400 text-sm">Title</label>
                <input
                  type="text"
                  value={newTicket.title}
                  onChange={(e) =>
                    setNewTicket({ ...newTicket, title: e.target.value })
                  }
                  className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white focus:outline-none focus:border-orange-400 transition-colors"
                  placeholder="Brief description of your issue"
                />
              </div>
              <div>
                <label className="text-gray-400 text-sm">Category</label>
                <select
                  value={newTicket.category}
                  onChange={(e) =>
                    setNewTicket({ ...newTicket, category: e.target.value })
                  }
                  className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white focus:outline-none focus:border-orange-400 transition-colors"
                >
                  <option value="">Select a category</option>
                  {mockSupportData.categories.map((category) => (
                    <option key={category.id} value={category.id}>
                      {category.name}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="text-gray-400 text-sm">Priority</label>
                <select
                  value={newTicket.priority}
                  onChange={(e) =>
                    setNewTicket({ ...newTicket, priority: e.target.value })
                  }
                  className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white focus:outline-none focus:border-orange-400 transition-colors"
                >
                  <option value="low">Low</option>
                  <option value="medium">Medium</option>
                  <option value="high">High</option>
                </select>
              </div>
              <div>
                <label className="text-gray-400 text-sm">Description</label>
                <textarea
                  rows={4}
                  value={newTicket.description}
                  onChange={(e) =>
                    setNewTicket({ ...newTicket, description: e.target.value })
                  }
                  className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white focus:outline-none focus:border-orange-400 transition-colors resize-none"
                  placeholder="Please provide detailed information about your issue..."
                />
              </div>
              <div className="flex space-x-3">
                <button
                  onClick={handleCreateTicket}
                  className="flex-1 px-4 py-2 bg-orange-400 text-black rounded-lg hover:bg-orange-500 transition-colors font-semibold"
                >
                  Create Ticket
                </button>
                <button
                  onClick={() => setShowNewTicketModal(false)}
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

// Account Settings Component
const AccountSettings = () => {
  const [activeTab, setActiveTab] = useState("profile");
  const [showPasswordModal, setShowPasswordModal] = useState(false);
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [profileData, setProfileData] = useState(mockAccountData.profile);
  const [preferences, setPreferences] = useState(
    mockAccountData.profile.preferences
  );

  const tabs = [
    { id: "profile", name: "Profile", icon: User },
    { id: "security", name: "Security", icon: Shield },
    { id: "notifications", name: "Notifications", icon: Bell },
    { id: "payment", name: "Payment Methods", icon: CreditCard },
    { id: "privacy", name: "Privacy", icon: Lock },
  ];

  const handleSaveProfile = () => {
    // In a real app, this would save to the backend
    console.log("Profile saved:", profileData);
  };

  const handleSavePreferences = () => {
    // In a real app, this would save to the backend
    console.log("Preferences saved:", preferences);
  };

  return (
    <div className="space-y-6">
      {/* Enhanced Header */}
      <div className="bg-gradient-to-r from-indigo-400/10 via-purple-400/10 to-pink-400/10 rounded-2xl border border-white/10 p-6">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <h2 className="text-3xl font-bold text-white flex items-center gap-3">
              <Settings className="w-8 h-8 text-indigo-400" />
              Account Settings
            </h2>
            <p className="text-gray-300 mt-2">
              Manage your profile, security, and preferences
            </p>
          </div>
          <div className="flex gap-3">
            <button
              onClick={handleSaveProfile}
              className="px-6 py-2 bg-indigo-400 text-black rounded-xl hover:bg-indigo-500 transition-all duration-200 flex items-center gap-2 font-semibold"
            >
              <Save className="w-4 h-4" />
              Save Changes
            </button>
          </div>
        </div>
      </div>

      {/* Account Overview */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Profile Card */}
        <div className="lg:col-span-1 bg-white/5 rounded-2xl border border-white/10 p-6">
          <div className="text-center mb-6">
            <div className="relative inline-block">
              <img
                src={profileData.avatar}
                alt="Profile"
                className="w-24 h-24 rounded-full object-cover border-4 border-white/10"
              />
              <button className="absolute -bottom-2 -right-2 w-8 h-8 bg-indigo-400 rounded-full flex items-center justify-center hover:bg-indigo-500 transition-colors">
                <Camera className="w-4 h-4 text-black" />
              </button>
            </div>
            <h3 className="text-white font-semibold text-lg mt-4">
              {profileData.firstName} {profileData.lastName}
            </h3>
            <p className="text-gray-400">{profileData.email}</p>
          </div>

          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-gray-400">Member since</span>
              <span className="text-white">March 2024</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-gray-400">Last login</span>
              <span className="text-white">
                {mockAccountData.security.lastLogin}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-gray-400">Two-factor</span>
              <span
                className={`px-2 py-1 rounded-full text-xs font-semibold ${
                  mockAccountData.security.twoFactorEnabled
                    ? "bg-green-400/20 text-green-400 border border-green-400/30"
                    : "bg-red-400/20 text-red-400 border border-red-400/30"
                }`}
              >
                {mockAccountData.security.twoFactorEnabled
                  ? "Enabled"
                  : "Disabled"}
              </span>
            </div>
          </div>
        </div>

        {/* Quick Stats */}
        <div className="lg:col-span-2 grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-gradient-to-br from-indigo-400/20 to-indigo-600/20 rounded-2xl border border-indigo-400/30 p-6 hover:scale-105 transition-all duration-300">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-indigo-400 text-sm font-medium">
                  Active Listings
                </p>
                <p className="text-3xl font-bold text-white">3</p>
                <p className="text-indigo-400 text-sm flex items-center gap-1">
                  <Package className="w-4 h-4" />
                  Items for rent
                </p>
              </div>
              <div className="w-12 h-12 bg-indigo-400/20 rounded-xl flex items-center justify-center">
                <Package className="w-6 h-6 text-indigo-400" />
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-green-400/20 to-green-600/20 rounded-2xl border border-green-400/30 p-6 hover:scale-105 transition-all duration-300">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-green-400 text-sm font-medium">
                  Total Earnings
                </p>
                <p className="text-3xl font-bold text-white">$2,450</p>
                <p className="text-green-400 text-sm flex items-center gap-1">
                  <DollarSign className="w-4 h-4" />
                  This month
                </p>
              </div>
              <div className="w-12 h-12 bg-green-400/20 rounded-xl flex items-center justify-center">
                <DollarSign className="w-6 h-6 text-green-400" />
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-purple-400/20 to-purple-600/20 rounded-2xl border border-purple-400/30 p-6 hover:scale-105 transition-all duration-300">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-purple-400 text-sm font-medium">Rating</p>
                <p className="text-3xl font-bold text-white">4.8</p>
                <p className="text-purple-400 text-sm flex items-center gap-1">
                  <Star className="w-4 h-4" />
                  Out of 5
                </p>
              </div>
              <div className="w-12 h-12 bg-purple-400/20 rounded-xl flex items-center justify-center">
                <Star className="w-6 h-6 text-purple-400" />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Settings Tabs */}
      <div className="bg-white/5 rounded-2xl border border-white/10 overflow-hidden">
        {/* Tab Navigation */}
        <div className="flex border-b border-white/10 overflow-x-auto">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-6 py-4 text-sm font-medium transition-all duration-200 whitespace-nowrap ${
                activeTab === tab.id
                  ? "text-indigo-400 border-b-2 border-indigo-400 bg-indigo-400/10"
                  : "text-gray-400 hover:text-white hover:bg-white/5"
              }`}
            >
              <tab.icon className="w-4 h-4" />
              {tab.name}
            </button>
          ))}
        </div>

        {/* Tab Content */}
        <div className="p-6">
          {activeTab === "profile" && (
            <div className="space-y-6">
              <h3 className="text-xl font-bold text-white mb-6">
                Profile Information
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="text-gray-400 text-sm">First Name</label>
                  <input
                    type="text"
                    value={profileData.firstName}
                    onChange={(e) =>
                      setProfileData({
                        ...profileData,
                        firstName: e.target.value,
                      })
                    }
                    className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white focus:outline-none focus:border-indigo-400 transition-colors"
                  />
                </div>
                <div>
                  <label className="text-gray-400 text-sm">Last Name</label>
                  <input
                    type="text"
                    value={profileData.lastName}
                    onChange={(e) =>
                      setProfileData({
                        ...profileData,
                        lastName: e.target.value,
                      })
                    }
                    className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white focus:outline-none focus:border-indigo-400 transition-colors"
                  />
                </div>
                <div>
                  <label className="text-gray-400 text-sm">Email</label>
                  <input
                    type="email"
                    value={profileData.email}
                    onChange={(e) =>
                      setProfileData({ ...profileData, email: e.target.value })
                    }
                    className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white focus:outline-none focus:border-indigo-400 transition-colors"
                  />
                </div>
                <div>
                  <label className="text-gray-400 text-sm">Phone</label>
                  <input
                    type="tel"
                    value={profileData.phone}
                    onChange={(e) =>
                      setProfileData({ ...profileData, phone: e.target.value })
                    }
                    className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white focus:outline-none focus:border-indigo-400 transition-colors"
                  />
                </div>
                <div>
                  <label className="text-gray-400 text-sm">Date of Birth</label>
                  <input
                    type="date"
                    value={profileData.dateOfBirth}
                    onChange={(e) =>
                      setProfileData({
                        ...profileData,
                        dateOfBirth: e.target.value,
                      })
                    }
                    className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white focus:outline-none focus:border-indigo-400 transition-colors"
                  />
                </div>
              </div>

              <div>
                <label className="text-gray-400 text-sm">Address</label>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-2">
                  <input
                    type="text"
                    placeholder="Street Address"
                    value={profileData.address.street}
                    onChange={(e) =>
                      setProfileData({
                        ...profileData,
                        address: {
                          ...profileData.address,
                          street: e.target.value,
                        },
                      })
                    }
                    className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white focus:outline-none focus:border-indigo-400 transition-colors"
                  />
                  <input
                    type="text"
                    placeholder="City"
                    value={profileData.address.city}
                    onChange={(e) =>
                      setProfileData({
                        ...profileData,
                        address: {
                          ...profileData.address,
                          city: e.target.value,
                        },
                      })
                    }
                    className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white focus:outline-none focus:border-indigo-400 transition-colors"
                  />
                  <input
                    type="text"
                    placeholder="State"
                    value={profileData.address.state}
                    onChange={(e) =>
                      setProfileData({
                        ...profileData,
                        address: {
                          ...profileData.address,
                          state: e.target.value,
                        },
                      })
                    }
                    className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white focus:outline-none focus:border-indigo-400 transition-colors"
                  />
                  <input
                    type="text"
                    placeholder="ZIP Code"
                    value={profileData.address.zipCode}
                    onChange={(e) =>
                      setProfileData({
                        ...profileData,
                        address: {
                          ...profileData.address,
                          zipCode: e.target.value,
                        },
                      })
                    }
                    className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white focus:outline-none focus:border-indigo-400 transition-colors"
                  />
                </div>
              </div>
            </div>
          )}

          {activeTab === "security" && (
            <div className="space-y-6">
              <h3 className="text-xl font-bold text-white mb-6">
                Security Settings
              </h3>

              <div className="space-y-4">
                <div className="flex items-center justify-between p-4 bg-white/5 rounded-xl">
                  <div>
                    <h4 className="text-white font-semibold">
                      Two-Factor Authentication
                    </h4>
                    <p className="text-gray-400 text-sm">
                      Add an extra layer of security to your account
                    </p>
                  </div>
                  <button
                    className={`px-4 py-2 rounded-lg font-semibold transition-colors ${
                      mockAccountData.security.twoFactorEnabled
                        ? "bg-green-400 text-black hover:bg-green-500"
                        : "bg-gray-400 text-white hover:bg-gray-500"
                    }`}
                  >
                    {mockAccountData.security.twoFactorEnabled
                      ? "Enabled"
                      : "Enable"}
                  </button>
                </div>

                <div className="flex items-center justify-between p-4 bg-white/5 rounded-xl">
                  <div>
                    <h4 className="text-white font-semibold">
                      Change Password
                    </h4>
                    <p className="text-gray-400 text-sm">
                      Last changed:{" "}
                      {mockAccountData.security.passwordLastChanged}
                    </p>
                  </div>
                  <button
                    onClick={() => setShowPasswordModal(true)}
                    className="px-4 py-2 bg-indigo-400 text-black rounded-lg hover:bg-indigo-500 transition-colors font-semibold"
                  >
                    Change
                  </button>
                </div>

                <div className="space-y-4">
                  <h4 className="text-white font-semibold">Login History</h4>
                  <div className="space-y-3">
                    {mockAccountData.security.loginHistory.map(
                      (login, index) => (
                        <div
                          key={index}
                          className="flex items-center justify-between p-3 bg-white/5 rounded-lg"
                        >
                          <div>
                            <p className="text-white text-sm">{login.device}</p>
                            <p className="text-gray-400 text-xs">
                              {login.location}
                            </p>
                          </div>
                          <span className="text-gray-400 text-xs">
                            {login.date}
                          </span>
                        </div>
                      )
                    )}
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === "notifications" && (
            <div className="space-y-6">
              <h3 className="text-xl font-bold text-white mb-6">
                Notification Preferences
              </h3>

              <div className="space-y-4">
                <div className="flex items-center justify-between p-4 bg-white/5 rounded-xl">
                  <div>
                    <h4 className="text-white font-semibold">
                      Email Notifications
                    </h4>
                    <p className="text-gray-400 text-sm">
                      Receive updates via email
                    </p>
                  </div>
                  <button
                    className={`w-12 h-6 rounded-full transition-colors ${
                      preferences.notifications.email
                        ? "bg-indigo-400"
                        : "bg-gray-400"
                    }`}
                  >
                    <div
                      className={`w-4 h-4 bg-white rounded-full transition-transform ${
                        preferences.notifications.email
                          ? "translate-x-6"
                          : "translate-x-1"
                      }`}
                    />
                  </button>
                </div>

                <div className="flex items-center justify-between p-4 bg-white/5 rounded-xl">
                  <div>
                    <h4 className="text-white font-semibold">
                      SMS Notifications
                    </h4>
                    <p className="text-gray-400 text-sm">
                      Receive updates via text message
                    </p>
                  </div>
                  <button
                    className={`w-12 h-6 rounded-full transition-colors ${
                      preferences.notifications.sms
                        ? "bg-indigo-400"
                        : "bg-gray-400"
                    }`}
                  >
                    <div
                      className={`w-4 h-4 bg-white rounded-full transition-transform ${
                        preferences.notifications.sms
                          ? "translate-x-6"
                          : "translate-x-1"
                      }`}
                    />
                  </button>
                </div>

                <div className="flex items-center justify-between p-4 bg-white/5 rounded-xl">
                  <div>
                    <h4 className="text-white font-semibold">
                      Push Notifications
                    </h4>
                    <p className="text-gray-400 text-sm">
                      Receive updates in the app
                    </p>
                  </div>
                  <button
                    className={`w-12 h-6 rounded-full transition-colors ${
                      preferences.notifications.push
                        ? "bg-indigo-400"
                        : "bg-gray-400"
                    }`}
                  >
                    <div
                      className={`w-4 h-4 bg-white rounded-full transition-transform ${
                        preferences.notifications.push
                          ? "translate-x-6"
                          : "translate-x-1"
                      }`}
                    />
                  </button>
                </div>
              </div>
            </div>
          )}

          {activeTab === "payment" && (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <h3 className="text-xl font-bold text-white">
                  Payment Methods
                </h3>
                <button
                  onClick={() => setShowPaymentModal(true)}
                  className="px-4 py-2 bg-indigo-400 text-black rounded-lg hover:bg-indigo-500 transition-colors font-semibold flex items-center gap-2"
                >
                  <Plus className="w-4 h-4" />
                  Add Payment Method
                </button>
              </div>

              <div className="space-y-4">
                {mockAccountData.paymentMethods.map((method) => (
                  <div
                    key={method.id}
                    className="flex items-center justify-between p-4 bg-white/5 rounded-xl"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-indigo-400/20 rounded-lg flex items-center justify-center">
                        <CreditCard className="w-5 h-5 text-indigo-400" />
                      </div>
                      <div>
                        <h4 className="text-white font-semibold">
                          {method.brand} •••• {method.last4}
                        </h4>
                        <p className="text-gray-400 text-sm">
                          Expires {method.expiry}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      {method.isDefault && (
                        <span className="px-2 py-1 bg-green-400/20 text-green-400 rounded-full text-xs font-semibold">
                          Default
                        </span>
                      )}
                      <button className="p-2 text-gray-400 hover:text-white transition-colors">
                        <Edit className="w-4 h-4" />
                      </button>
                      <button className="p-2 text-red-400 hover:text-red-300 transition-colors">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === "privacy" && (
            <div className="space-y-6">
              <h3 className="text-xl font-bold text-white mb-6">
                Privacy Settings
              </h3>

              <div className="space-y-4">
                <div>
                  <label className="text-gray-400 text-sm">
                    Profile Visibility
                  </label>
                  <select
                    value={preferences.privacy.profileVisibility}
                    onChange={(e) =>
                      setPreferences({
                        ...preferences,
                        privacy: {
                          ...preferences.privacy,
                          profileVisibility: e.target.value,
                        },
                      })
                    }
                    className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white focus:outline-none focus:border-indigo-400 transition-colors"
                  >
                    <option value="public">Public</option>
                    <option value="private">Private</option>
                    <option value="friends">Friends Only</option>
                  </select>
                </div>

                <div className="flex items-center justify-between p-4 bg-white/5 rounded-xl">
                  <div>
                    <h4 className="text-white font-semibold">
                      Show Email Address
                    </h4>
                    <p className="text-gray-400 text-sm">
                      Allow others to see your email
                    </p>
                  </div>
                  <button
                    className={`w-12 h-6 rounded-full transition-colors ${
                      preferences.privacy.showEmail
                        ? "bg-indigo-400"
                        : "bg-gray-400"
                    }`}
                  >
                    <div
                      className={`w-4 h-4 bg-white rounded-full transition-transform ${
                        preferences.privacy.showEmail
                          ? "translate-x-6"
                          : "translate-x-1"
                      }`}
                    />
                  </button>
                </div>

                <div className="flex items-center justify-between p-4 bg-white/5 rounded-xl">
                  <div>
                    <h4 className="text-white font-semibold">
                      Show Phone Number
                    </h4>
                    <p className="text-gray-400 text-sm">
                      Allow others to see your phone number
                    </p>
                  </div>
                  <button
                    className={`w-12 h-6 rounded-full transition-colors ${
                      preferences.privacy.showPhone
                        ? "bg-indigo-400"
                        : "bg-gray-400"
                    }`}
                  >
                    <div
                      className={`w-4 h-4 bg-white rounded-full transition-transform ${
                        preferences.privacy.showPhone
                          ? "translate-x-6"
                          : "translate-x-1"
                      }`}
                    />
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Password Change Modal */}
      {showPasswordModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-gray-900 rounded-2xl border border-white/10 max-w-md w-full">
            <div className="p-6 border-b border-white/10">
              <div className="flex items-center justify-between">
                <h3 className="text-xl font-bold text-white">
                  Change Password
                </h3>
                <button
                  onClick={() => setShowPasswordModal(false)}
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>
            <div className="p-6 space-y-6">
              <div>
                <label className="text-gray-400 text-sm">
                  Current Password
                </label>
                <input
                  type="password"
                  className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white focus:outline-none focus:border-indigo-400 transition-colors"
                  placeholder="Enter current password"
                />
              </div>
              <div>
                <label className="text-gray-400 text-sm">New Password</label>
                <input
                  type="password"
                  className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white focus:outline-none focus:border-indigo-400 transition-colors"
                  placeholder="Enter new password"
                />
              </div>
              <div>
                <label className="text-gray-400 text-sm">
                  Confirm New Password
                </label>
                <input
                  type="password"
                  className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white focus:outline-none focus:border-indigo-400 transition-colors"
                  placeholder="Confirm new password"
                />
              </div>
              <div className="flex space-x-3">
                <button className="flex-1 px-4 py-2 bg-indigo-400 text-black rounded-lg hover:bg-indigo-500 transition-colors font-semibold">
                  Change Password
                </button>
                <button
                  onClick={() => setShowPasswordModal(false)}
                  className="px-4 py-2 bg-gray-400 text-white rounded-lg hover:bg-gray-500 transition-colors font-semibold"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Add Payment Method Modal */}
      {showPaymentModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-gray-900 rounded-2xl border border-white/10 max-w-md w-full">
            <div className="p-6 border-b border-white/10">
              <div className="flex items-center justify-between">
                <h3 className="text-xl font-bold text-white">
                  Add Payment Method
                </h3>
                <button
                  onClick={() => setShowPaymentModal(false)}
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>
            <div className="p-6 space-y-6">
              <div>
                <label className="text-gray-400 text-sm">Card Number</label>
                <input
                  type="text"
                  className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white focus:outline-none focus:border-indigo-400 transition-colors"
                  placeholder="1234 5678 9012 3456"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-gray-400 text-sm">Expiry Date</label>
                  <input
                    type="text"
                    className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white focus:outline-none focus:border-indigo-400 transition-colors"
                    placeholder="MM/YY"
                  />
                </div>
                <div>
                  <label className="text-gray-400 text-sm">CVV</label>
                  <input
                    type="text"
                    className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white focus:outline-none focus:border-indigo-400 transition-colors"
                    placeholder="123"
                  />
                </div>
              </div>
              <div>
                <label className="text-gray-400 text-sm">Cardholder Name</label>
                <input
                  type="text"
                  className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white focus:outline-none focus:border-indigo-400 transition-colors"
                  placeholder="John Doe"
                />
              </div>
              <div className="flex space-x-3">
                <button className="flex-1 px-4 py-2 bg-indigo-400 text-black rounded-lg hover:bg-indigo-500 transition-colors font-semibold">
                  Add Card
                </button>
                <button
                  onClick={() => setShowPaymentModal(false)}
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

export const UserDashboard = () => {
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
      overview: "Dashboard Overview",
      rentals: "My Rentals",
      listings: "My Listings",
      "add-item": "Add New Item",
      earnings: "Earnings",
      wallet: "Wallet & Deposit",
      collateral: "Collateral",
      subscription: "Premium Subscription",
      favorites: "Favorites",
      messages: "Messages",
      reviews: "Reviews",
      support: "Report a Problem",
      settings: "Account Settings",
    };
    return titles[section] || "Dashboard";
  };

  const renderContent = () => {
    switch (activeSection) {
      case "overview":
        return <UserOverview />;
      case "rentals":
        return <MyRentals />;
      case "listings":
        return <MyListings />;
      case "collateral":
        return <MyCollaterals />;
      case "add-item":
        return <AddNewItem />;
      case "earnings":
        return <Earnings />;
      case "wallet":
        return <WalletDeposit />;
      case "subscription":
        return <PremiumSubscription />;
      case "favorites":
        return <Favorites />;
      case "messages":
        return <Messages />;
      case "reviews":
        return <Reviews />;
      case "support":
        return <Support />;
      case "settings":
        return <AccountSettings />;
      default:
        return (
          <div className="text-center py-12">
            <h3 className="text-xl text-white mb-2">
              {getSectionTitle(activeSection)}
            </h3>
            <p className="text-gray-400">
              This section is under development...
            </p>
          </div>
        );
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-900">
      <Sidebar
        isCollapsed={false}
        onToggle={() => setSidebarCollapsed(!sidebarCollapsed)}
        activeSection={activeSection}
        onSectionChange={handleSectionChange}
      />

      <div className="transition-all duration-300 ml-0 lg:ml-64">
        <DashboardHeader
          onToggleSidebar={() => setSidebarCollapsed(!sidebarCollapsed)}
          title={getSectionTitle(activeSection)}
        />

        <main className="p-4 sm:p-6">{renderContent()}</main>
      </div>

      {/* Mobile Overlay */}
      {sidebarCollapsed && (
        <div
          className="fixed inset-0 bg-black/50 z-30 lg:hidden"
          onClick={() => setSidebarCollapsed(true)}
        />
      )}

      {/* Mobile Sidebar */}
      <div
        className={`fixed left-0 top-0 h-full bg-black/95 backdrop-blur-md border-r border-white/10 transition-transform duration-300 z-40 lg:hidden ${
          sidebarCollapsed ? "translate-x-0" : "-translate-x-full"
        } w-64`}
      >
        <Sidebar
          isCollapsed={false}
          onToggle={() => setSidebarCollapsed(!sidebarCollapsed)}
          activeSection={activeSection}
          onSectionChange={(section) => {
            setActiveSection(section);
            setSidebarCollapsed(false); // Auto-close on mobile
          }}
        />
      </div>
    </div>
  );
};
