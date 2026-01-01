import { BellIcon, CheckCircle, CheckIcon, Users } from "lucide-react";

export function LeftSideSignIn() {
  return (
    <div className="hidden lg:flex lg:w-1/2 bg-linear-to-br from-blue-950 via-blue-900 to-indigo-900 relative overflow-hidden">
      {/* Decorative blurred circles */}
      <div className="absolute top-20 left-10 w-72 h-72 rounded-full bg-sky-500/30 blur-3xl animate-pulse"></div>
      <div className="absolute bottom-32 right-10 w-80 h-80 rounded-full bg-blue-400/20 blur-3xl animate-pulse delay-1000"></div>
      <div className="absolute top-1/2 left-1/3 w-64 h-64 rounded-full bg-indigo-500/25 blur-3xl"></div>

      {/* Grid pattern overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-size-[60px_60px]"></div>

      {/* Content */}
      <div className="relative z-10 flex flex-col justify-between p-12 w-full">
        {/* Logo & Brand */}
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-white/10 backdrop-blur-sm flex items-center justify-center border border-white/20">
            <CheckCircle size={20} className="text-white" />
          </div>
          <span className="text-white font-semibold text-xl tracking-tight">
            ApprovalHub
          </span>
        </div>

        {/* Main content */}
        <div className="space-y-6">
          <h1 className="text-4xl lg:text-5xl font-bold text-white leading-tight">
            Streamline your
            <br />
            <span className="text-transparent bg-clip-text bg-linear-to-r from-sky-400 to-blue-400">
              approval workflow
            </span>
          </h1>
          <p className="text-blue-200/80 text-lg max-w-md leading-relaxed">
            Manage approvals efficiently with real-time tracking, automated
            notifications, and seamless collaboration.
          </p>

          {/* Feature highlights */}
          <div className="flex flex-col gap-4 pt-4">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-green-500/20 flex items-center justify-center">
                <CheckIcon size={15} className="text-green-400" />
              </div>
              <span className="text-white/80 text-sm">
                Fast & secure approval process
              </span>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-blue-500/20 flex items-center justify-center">
                <BellIcon size={15} className="text-blue-400" />
              </div>
              <span className="text-white/80 text-sm">
                Real-time notifications
              </span>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-indigo-500/20 flex items-center justify-center">
                <Users size={15} className="text-indigo-400" />
              </div>
              <span className="text-white/80 text-sm">
                Team collaboration tools
              </span>
            </div>
          </div>
        </div>

        {/* Footer */}
        <p className="text-blue-300/50 text-sm">
          © {new Date().getFullYear()} IT Development. All rights reserved.
        </p>
      </div>
    </div>
  );
}
