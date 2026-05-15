import { motion } from "motion/react";
import { Sparkles, TrendingUp, Users } from "lucide-react";
import { Card } from "./ui/card";

export function WelcomeBanner() {
  const currentHour = new Date().getHours();
  const greeting = currentHour < 12 ? "Good morning" : currentHour < 18 ? "Good afternoon" : "Good evening";

  return (
    <motion.div
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="mb-8"
    >
      <Card className="relative overflow-hidden border-2 border-purple-200/50 bg-gradient-to-br from-purple-50 via-white to-pink-50">
        {/* Animated background elements */}
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            rotate: [0, 90, 0],
          }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="absolute -top-24 -right-24 w-48 h-48 bg-gradient-to-br from-purple-300/20 to-pink-300/20 rounded-full blur-3xl"
        />
        <motion.div
          animate={{
            scale: [1.2, 1, 1.2],
            rotate: [90, 0, 90],
          }}
          transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
          className="absolute -bottom-24 -left-24 w-48 h-48 bg-gradient-to-br from-blue-300/20 to-purple-300/20 rounded-full blur-3xl"
        />

        <div className="relative p-8">
          <div className="flex items-center justify-between">
            <div className="space-y-3">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 }}
                className="flex items-center gap-2"
              >
                <Sparkles className="w-5 h-5 text-purple-600" />
                <span className="text-sm font-medium text-purple-600">Welcome back</span>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 }}
                className="text-3xl font-bold text-[#1E1B4B]"
              >
                {greeting}, Admin! 👋
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.4 }}
                className="text-[#64748B] max-w-xl"
              >
                Here's what's happening with your organization today. You have 3 pending approvals and 5 new applications.
              </motion.p>
            </div>

            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.5 }}
              className="hidden lg:flex gap-6"
            >
              <div className="text-center">
                <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-500 flex items-center justify-center mb-2 shadow-lg shadow-emerald-500/30">
                  <Users className="w-10 h-10 text-white" />
                </div>
                <p className="text-2xl font-bold text-[#1E1B4B]">248</p>
                <p className="text-xs text-[#64748B]">Active Staff</p>
              </div>

              <div className="text-center">
                <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center mb-2 shadow-lg shadow-purple-500/30">
                  <TrendingUp className="w-10 h-10 text-white" />
                </div>
                <p className="text-2xl font-bold text-[#1E1B4B]">94%</p>
                <p className="text-xs text-[#64748B]">Attendance</p>
              </div>
            </motion.div>
          </div>
        </div>
      </Card>
    </motion.div>
  );
}
