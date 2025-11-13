import React, { useRef, useState } from "react";
import { Card, CardContent } from "./components/ui/card";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from "recharts";
import { Home, FileText, Users, BarChart3, Settings, Upload } from "lucide-react";

const dataBar = [
  { name: "Jan", value: 120 },
  { name: "Feb", value: 200 },
  { name: "Mar", value: 150 },
  { name: "Apr", value: 250 },
  { name: "May", value: 180 },
  { name: "Jun", value: 300 },
];

const dataPie = [
  { name: "Sales", value: 45 },
  { name: "Marketing", value: 30 },
  { name: "Admin", value: 25 },
];

const COLORS = ["#2563eb", "#60a5fa", "#93c5fd"];

export default function QuotationDashboard() {
  const fileInputRef = useRef(null);
  const [quotations, setQuotations] = useState([]);

  const handleUploadClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (event) => {
    const files = Array.from(event.target.files);
    if (files.length > 0) {
      const uploaded = files.map((file) => ({
        name: file.name,
        date: new Date().toLocaleDateString(),
        size: (file.size / 1024).toFixed(1) + " KB",
        url: URL.createObjectURL(file),
      }));
      setQuotations((prev) => [...prev, ...uploaded]);
      alert(`${files.length} quotation(s) uploaded successfully!`);
    }
  };

  return (
  <div className="flex h-screen bg-gray-50">
    <h1 className="text-4xl font-bold text-blue-500 mb-6">
      Tailwind 4 is working!
    </h1>

    {/* Sidebar */}
    <div className="w-64 bg-white shadow-md flex flex-col p-5">
      <h1 className="text-2xl font-bold text-blue-600 mb-10">Synergy XYZ</h1>
        <nav className="space-y-4">
          <a href="#" className="flex items-center gap-3 text-blue-600 font-medium">
            <Home size={18} /> Dashboard
          </a>
          <a href="#" className="flex items-center gap-3 text-gray-600 hover:text-blue-600">
            <FileText size={18} /> Quotations
          </a>
          <a href="#" className="flex items-center gap-3 text-gray-600 hover:text-blue-600">
            <Users size={18} /> Clients
          </a>
          <a href="#" className="flex items-center gap-3 text-gray-600 hover:text-blue-600">
            <BarChart3 size={18} /> Reports
          </a>
          <a href="#" className="flex items-center gap-3 text-gray-600 hover:text-blue-600">
            <Settings size={18} /> Settings
          </a>
        </nav>
      </div>

      {/* Main Content */}
      <div className="flex-1 p-8 overflow-y-auto">
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-3xl font-semibold">Quotation Overview</h2>
          <button
            onClick={handleUploadClick}
            className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg shadow-sm transition"
          >
            <Upload size={18} /> Upload Quotation
          </button>
          <input
            type="file"
            ref={fileInputRef}
            onChange={handleFileChange}
            multiple
            accept=".pdf,.xlsx,.xls"
            className="hidden"
          />
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-4 gap-6 mb-10">
          <Card className="bg-white shadow-sm">
            <CardContent className="p-5">
              <p className="text-gray-500">Total Quotations</p>
              <h3 className="text-2xl font-bold mt-2">{quotations.length}</h3>
              <span className="text-green-600 text-sm">Updated dynamically</span>
            </CardContent>
          </Card>
          <Card className="bg-white shadow-sm">
            <CardContent className="p-5">
              <p className="text-gray-500">Total Revenue</p>
              <h3 className="text-2xl font-bold mt-2">$98,500</h3>
              <span className="text-green-600 text-sm">+8.2% from last month</span>
            </CardContent>
          </Card>
          <Card className="bg-white shadow-sm">
            <CardContent className="p-5">
              <p className="text-gray-500">Pending Approvals</p>
              <h3 className="text-2xl font-bold mt-2">32</h3>
              <span className="text-yellow-500 text-sm">Awaiting manager review</span>
            </CardContent>
          </Card>
          <Card className="bg-white shadow-sm">
            <CardContent className="p-5">
              <p className="text-gray-500">Success Rate</p>
              <h3 className="text-2xl font-bold mt-2">76%</h3>
              <span className="text-red-500 text-sm">-3% from last month</span>
            </CardContent>
          </Card>
        </div>

        {/* Charts Section */}
        <div className="grid grid-cols-2 gap-8 mb-10">
          <Card className="bg-white shadow-sm">
            <CardContent className="p-6">
              <h4 className="text-lg font-semibold mb-4">Monthly Quotation Trends</h4>
              <ResponsiveContainer width="100%" height={250}>
                <BarChart data={dataBar}>
                  <XAxis dataKey="name" />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="value" fill="#2563eb" radius={[8, 8, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          <Card className="bg-white shadow-sm">
            <CardContent className="p-6">
              <h4 className="text-lg font-semibold mb-4">Department Performance</h4>
              <ResponsiveContainer width="100%" height={250}>
                <PieChart>
                  <Pie data={dataPie} cx="50%" cy="50%" labelLine={false} outerRadius={90} dataKey="value">
                    {dataPie.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </div>

        {/* Uploaded Quotations Table */}
        <Card className="bg-white shadow-sm">
          <CardContent className="p-6">
            <h4 className="text-lg font-semibold mb-4">Uploaded Quotations</h4>
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b text-gray-600">
                  <th className="py-2">File Name</th>
                  <th className="py-2">Upload Date</th>
                  <th className="py-2">File Size</th>
                </tr>
              </thead>
              <tbody>
                {quotations.length === 0 ? (
                  <tr>
                    <td colSpan="3" className="text-center text-gray-400 py-4">
                      No quotations uploaded yet.
                    </td>
                  </tr>
                ) : (
                  quotations.map((q, i) => (
                    <tr key={i} className="border-b hover:bg-gray-50">
                      <td className="py-2">
                        <a href={q.url} target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline font-medium">
                          {q.name}
                        </a>
                      </td>
                      <td className="py-2">{q.date}</td>
                      <td className="py-2">{q.size}</td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
