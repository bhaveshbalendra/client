import { BarChart3, FileText, Plus, Settings } from "lucide-react";
import { useState } from "react";
import { Route, BrowserRouter as Router, Routes } from "react-router-dom";
import BlogEditor from "./components/BlogEditor";
import BlogList from "./components/BlogList";
import Dashboard from "./components/Dashboard";
import Sidebar from "./components/Sidebar";

function App() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const navigation = [
    { name: "Dashboard", href: "/", icon: BarChart3 },
    { name: "Blog Posts", href: "/blogs", icon: FileText },
    { name: "Create Post", href: "/blogs/new", icon: Plus },
    { name: "Settings", href: "/settings", icon: Settings },
  ];

  return (
    <Router>
      <div className="flex h-screen bg-gray-100">
        <Sidebar
          navigation={navigation}
          open={sidebarOpen}
          setOpen={setSidebarOpen}
        />

        <div className="flex-1 flex flex-col overflow-hidden">
          {/* Mobile menu button */}
          <div className="lg:hidden">
            <button
              type="button"
              className="px-4 text-gray-500 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-indigo-500 md:hidden"
              onClick={() => setSidebarOpen(true)}
            >
              <span className="sr-only">Open sidebar</span>
              <svg
                className="h-6 w-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              </svg>
            </button>
          </div>

          <main className="flex-1 relative z-0 overflow-y-auto focus:outline-none">
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/blogs" element={<BlogList />} />
              <Route path="/blogs/new" element={<BlogEditor />} />
              <Route path="/blogs/edit/:id" element={<BlogEditor />} />
              <Route
                path="/settings"
                element={<div className="p-6">Settings Page</div>}
              />
            </Routes>
          </main>
        </div>
      </div>
    </Router>
  );
}

export default App;
