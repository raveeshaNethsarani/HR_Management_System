import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  LayoutDashboard,
  Users,
  Building2,
  CalendarCheck,
  CalendarClock,
  Wallet,
  UserPlus,
  TrendingUp,
  FolderKanban,
  FileText,
  Settings,
  Menu,
  Search,
  Bell,
  MessageSquare,
  User,
  Moon,
  Sun,
  ChevronRight,
  ChevronLeft,
  Crown,
  Sparkles,
  X
} from "lucide-react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "./ui/dropdown-menu";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { Badge } from "./ui/badge";
import { Card } from "./ui/card";
import { cn } from "../../lib/utils";

interface DashboardLayoutProps {
  children: React.ReactNode;
  currentPage: string;
  onPageChange: (page: string) => void;
}

const menuItems = [
  { icon: LayoutDashboard, label: "Dashboard", value: "dashboard" },
  { icon: Users, label: "Employees", value: "employees" },
  { icon: Building2, label: "Departments", value: "departments" },
  { icon: CalendarCheck, label: "Attendance", value: "attendance" },
  { icon: CalendarClock, label: "Leave Management", value: "leave" },
  { icon: Wallet, label: "Payroll", value: "payroll" },
  { icon: UserPlus, label: "Recruitment", value: "recruitment" },
  { icon: TrendingUp, label: "Performance", value: "performance" },
  { icon: FolderKanban, label: "Projects", value: "projects" },
  { icon: FileText, label: "Reports", value: "reports" },
  { icon: Settings, label: "Settings", value: "settings" },
];

export function DashboardLayout({ children, currentPage, onPageChange }: DashboardLayoutProps) {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [darkMode, setDarkMode] = useState(false);

  return (
    <div className="min-h-screen bg-background">
      {/* Sidebar */}
      <motion.aside
        initial={false}
        animate={{ width: sidebarCollapsed ? 80 : 280 }}
        transition={{ duration: 0.3, ease: "easeInOut" }}
        className="fixed left-0 top-0 z-40 h-screen border-r border-border/40"
        style={{
          background: "linear-gradient(180deg, #4C1D95 0%, #5B21B6 50%, #4C1D95 100%)"
        }}
      >
        <div className="flex h-full flex-col relative">
          {/* Glassmorphism Overlay */}
          <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent pointer-events-none" />

          {/* Logo Section */}
          <div className="relative flex h-20 items-center justify-between px-6 border-b border-white/10">
            <AnimatePresence mode="wait">
              {!sidebarCollapsed && (
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.2 }}
                  className="flex items-center gap-3"
                >
                  <div className="relative">
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#A855F7] via-[#7C3AED] to-[#4C1D95] flex items-center justify-center shadow-lg shadow-purple-500/50">
                      <Building2 className="w-5 h-5 text-white" />
                    </div>
                    <div className="absolute -top-1 -right-1 w-3 h-3 bg-emerald-500 rounded-full border-2 border-[#4C1D95]" />
                  </div>
                  <div>
                    <h1 className="text-lg font-bold text-white tracking-tight">HRMS Pro</h1>
                    <p className="text-xs text-purple-200">Enterprise Edition</p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
              className="p-2 rounded-lg bg-white/10 hover:bg-white/20 text-white backdrop-blur-sm transition-colors"
            >
              <motion.div
                animate={{ rotate: sidebarCollapsed ? 0 : 180 }}
                transition={{ duration: 0.3 }}
              >
                {sidebarCollapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
              </motion.div>
            </motion.button>
          </div>

          {/* Navigation */}
          <nav className="flex-1 overflow-y-auto p-4 space-y-1 scrollbar-thin scrollbar-thumb-purple-400/50 scrollbar-track-transparent">
            {menuItems.map((item, index) => {
              const Icon = item.icon;
              const isActive = currentPage === item.value;

              return (
                <motion.button
                  key={item.value}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.05 }}
                  whileHover={{ x: 4 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => onPageChange(item.value)}
                  className={cn(
                    "w-full flex items-center gap-3 px-4 py-3.5 rounded-xl transition-all duration-200 group relative overflow-hidden",
                    isActive
                      ? "bg-gradient-to-r from-[#7C3AED] to-[#A855F7] text-white shadow-lg shadow-purple-500/50"
                      : "text-purple-100/70 hover:text-white hover:bg-white/10"
                  )}
                >
                  {/* Active indicator */}
                  {isActive && (
                    <motion.div
                      layoutId="activeIndicator"
                      className="absolute left-0 top-0 bottom-0 w-1 bg-white rounded-r-full"
                      transition={{ type: "spring", stiffness: 300, damping: 30 }}
                    />
                  )}

                  {/* Glow effect on hover */}
                  {!isActive && (
                    <div className="absolute inset-0 bg-gradient-to-r from-purple-400/0 via-purple-400/10 to-purple-400/0 opacity-0 group-hover:opacity-100 transition-opacity" />
                  )}

                  <Icon className={cn(
                    "w-5 h-5 flex-shrink-0 relative z-10",
                    isActive && "drop-shadow-[0_0_8px_rgba(255,255,255,0.5)]"
                  )} />

                  <AnimatePresence mode="wait">
                    {!sidebarCollapsed && (
                      <motion.span
                        initial={{ opacity: 0, width: 0 }}
                        animate={{ opacity: 1, width: "auto" }}
                        exit={{ opacity: 0, width: 0 }}
                        transition={{ duration: 0.2 }}
                        className="font-medium text-sm whitespace-nowrap overflow-hidden"
                      >
                        {item.label}
                      </motion.span>
                    )}
                  </AnimatePresence>

                  {isActive && !sidebarCollapsed && (
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      className="ml-auto"
                    >
                      <div className="w-2 h-2 rounded-full bg-white/80 shadow-lg shadow-white/50" />
                    </motion.div>
                  )}
                </motion.button>
              );
            })}
          </nav>

          {/* Enterprise Subscription Card */}
          <AnimatePresence mode="wait">
            {!sidebarCollapsed && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 20 }}
                transition={{ duration: 0.3 }}
                className="p-4"
              >
                <Card className="relative overflow-hidden border-purple-300/20 bg-gradient-to-br from-purple-500/10 via-purple-600/5 to-transparent backdrop-blur-xl">
                  {/* Animated background gradient */}
                  <motion.div
                    animate={{
                      background: [
                        "radial-gradient(circle at 0% 0%, rgba(168, 85, 247, 0.2) 0%, transparent 50%)",
                        "radial-gradient(circle at 100% 100%, rgba(124, 58, 237, 0.2) 0%, transparent 50%)",
                        "radial-gradient(circle at 0% 0%, rgba(168, 85, 247, 0.2) 0%, transparent 50%)"
                      ]
                    }}
                    transition={{ duration: 5, repeat: Infinity, ease: "linear" }}
                    className="absolute inset-0"
                  />

                  <div className="relative p-4 space-y-3">
                    <div className="flex items-center gap-2">
                      <div className="p-2 rounded-lg bg-gradient-to-br from-amber-400 to-orange-500 shadow-lg shadow-amber-500/50">
                        <Crown className="w-4 h-4 text-white" />
                      </div>
                      <div className="flex-1">
                        <p className="text-sm font-bold text-white">Enterprise Plan</p>
                        <p className="text-xs text-purple-200">Active</p>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <div className="flex items-center justify-between text-xs">
                        <span className="text-purple-200">Usage</span>
                        <span className="font-medium text-white">248 / 500</span>
                      </div>
                      <div className="h-2 bg-purple-950/50 rounded-full overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: "50%" }}
                          transition={{ duration: 1, delay: 0.5 }}
                          className="h-full bg-gradient-to-r from-purple-500 to-pink-500 rounded-full"
                        />
                      </div>
                    </div>

                    <Button
                      size="sm"
                      className="w-full bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white border-0 shadow-lg shadow-purple-500/50 text-xs font-semibold"
                    >
                      <Sparkles className="w-3 h-3 mr-2" />
                      Upgrade Plan
                    </Button>
                  </div>
                </Card>
              </motion.div>
            )}
          </AnimatePresence>

          {/* User Profile */}
          <div className="p-4 border-t border-white/10">
            {sidebarCollapsed ? (
              <motion.div
                whileHover={{ scale: 1.05 }}
                className="flex justify-center"
              >
                <Avatar className="w-10 h-10 ring-2 ring-purple-400/50 ring-offset-2 ring-offset-[#4C1D95]">
                  <AvatarImage src="https://api.dicebear.com/7.x/avataaars/svg?seed=Admin" />
                  <AvatarFallback className="bg-gradient-to-br from-purple-400 to-pink-500 text-white">AD</AvatarFallback>
                </Avatar>
              </motion.div>
            ) : (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="flex items-center gap-3 px-3 py-3 rounded-xl bg-white/5 backdrop-blur-sm hover:bg-white/10 transition-colors group cursor-pointer"
              >
                <Avatar className="w-9 h-9 ring-2 ring-purple-400/30">
                  <AvatarImage src="https://api.dicebear.com/7.x/avataaars/svg?seed=Admin" />
                  <AvatarFallback className="bg-gradient-to-br from-purple-400 to-pink-500 text-white text-sm">AD</AvatarFallback>
                </Avatar>
                <div className="flex-1 overflow-hidden">
                  <p className="text-sm font-semibold text-white truncate">Admin User</p>
                  <p className="text-xs text-purple-200/70 truncate">admin@company.com</p>
                </div>
                <Settings className="w-4 h-4 text-purple-200/50 group-hover:text-purple-200 group-hover:rotate-90 transition-all duration-300" />
              </motion.div>
            )}
          </div>
        </div>
      </motion.aside>

      {/* Main Content */}
      <motion.div
        animate={{ marginLeft: sidebarCollapsed ? 80 : 280 }}
        transition={{ duration: 0.3, ease: "easeInOut" }}
        className="min-h-screen"
      >
        {/* Top Navbar */}
        <motion.header
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.3 }}
          className="sticky top-0 z-30 border-b border-purple-200/20 bg-white/80 backdrop-blur-xl shadow-sm"
        >
          <div className="flex h-16 items-center gap-4 px-6">
            {/* Breadcrumb */}
            <motion.div
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              className="flex items-center gap-2 text-sm"
            >
              <span className="text-muted-foreground font-medium">HRMS</span>
              <ChevronRight className="w-4 h-4 text-purple-300" />
              <span className="font-semibold text-[#1E1B4B] capitalize">{currentPage}</span>
            </motion.div>

            {/* Search */}
            <div className="ml-auto flex items-center gap-3">
              <motion.div
                whileHover={{ scale: 1.02 }}
                className="relative w-72"
              >
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-purple-400" />
                <Input
                  placeholder="Search employees, reports..."
                  className="pl-10 pr-4 h-10 bg-white/50 border-purple-200/50 focus:border-purple-400 focus:ring-purple-400/20 rounded-xl"
                />
              </motion.div>

              {/* Notifications */}
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Button
                  variant="ghost"
                  size="icon"
                  className="relative rounded-xl hover:bg-purple-50"
                >
                  <Bell className="w-5 h-5 text-[#64748B]" />
                  <motion.span
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="absolute -top-1 -right-1 w-5 h-5 bg-gradient-to-br from-purple-500 to-pink-500 text-white text-xs rounded-full flex items-center justify-center font-semibold shadow-lg shadow-purple-500/50"
                  >
                    3
                  </motion.span>
                </Button>
              </motion.div>

              {/* Messages */}
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Button
                  variant="ghost"
                  size="icon"
                  className="relative rounded-xl hover:bg-purple-50"
                >
                  <MessageSquare className="w-5 h-5 text-[#64748B]" />
                  <motion.span
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="absolute -top-1 -right-1 w-5 h-5 bg-gradient-to-br from-blue-500 to-cyan-500 text-white text-xs rounded-full flex items-center justify-center font-semibold shadow-lg shadow-blue-500/50"
                  >
                    5
                  </motion.span>
                </Button>
              </motion.div>

              {/* Theme Toggle */}
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => setDarkMode(!darkMode)}
                  className="rounded-xl hover:bg-purple-50"
                >
                  <motion.div
                    animate={{ rotate: darkMode ? 180 : 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    {darkMode ? (
                      <Sun className="w-5 h-5 text-amber-500" />
                    ) : (
                      <Moon className="w-5 h-5 text-[#64748B]" />
                    )}
                  </motion.div>
                </Button>
              </motion.div>

              <div className="w-px h-6 bg-purple-200" />

              {/* User Menu */}
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <motion.div whileHover={{ scale: 1.02 }}>
                    <Button
                      variant="ghost"
                      className="gap-3 h-10 px-3 rounded-xl hover:bg-purple-50"
                    >
                      <Avatar className="w-8 h-8 ring-2 ring-purple-400/30 ring-offset-1">
                        <AvatarImage src="https://api.dicebear.com/7.x/avataaars/svg?seed=Admin" />
                        <AvatarFallback className="bg-gradient-to-br from-purple-400 to-pink-500 text-white text-sm">
                          AD
                        </AvatarFallback>
                      </Avatar>
                      <div className="hidden md:block text-left">
                        <p className="text-sm font-semibold text-[#1E1B4B]">Admin User</p>
                        <p className="text-xs text-[#64748B]">Administrator</p>
                      </div>
                      <ChevronRight className="w-4 h-4 text-[#64748B]" />
                    </Button>
                  </motion.div>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-56 rounded-xl border-purple-200/50">
                  <DropdownMenuLabel className="font-semibold">My Account</DropdownMenuLabel>
                  <DropdownMenuSeparator className="bg-purple-100" />
                  <DropdownMenuItem className="rounded-lg cursor-pointer">
                    <User className="w-4 h-4 mr-2 text-purple-600" />
                    <span>Profile</span>
                  </DropdownMenuItem>
                  <DropdownMenuItem className="rounded-lg cursor-pointer">
                    <Settings className="w-4 h-4 mr-2 text-purple-600" />
                    <span>Settings</span>
                  </DropdownMenuItem>
                  <DropdownMenuSeparator className="bg-purple-100" />
                  <DropdownMenuItem className="text-rose-600 rounded-lg cursor-pointer">
                    Logout
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </div>
        </motion.header>

        {/* Page Content */}
        <main className="p-8 min-h-screen">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
          >
            {children}
          </motion.div>
        </main>
      </motion.div>
    </div>
  );
}
