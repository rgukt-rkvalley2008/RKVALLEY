"use client";

import React, { useState, useEffect } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { 
  User, 
  Users, 
  ShieldCheck, 
  KeyRound, 
  Mail, 
  Phone, 
  Building, 
  MapPin, 
  Briefcase, 
  Search, 
  Plus, 
  Edit3, 
  Trash2, 
  CheckCircle2, 
  AlertCircle, 
  Save 
} from "lucide-react";
import { 
  getUserProfile, 
  updateUserProfile, 
  getFacultyRecords, 
  saveFacultyRecord, 
  deleteFacultyRecord,
  type AdminFacultyItem 
} from "../actions/profile";
import Modal from "@/components/Modal";
import Toast from "@/components/Toast";

export default function FacultyProfilePage() {
  const { user, role } = useAuth();
  const [activeTab, setActiveTab] = useState<"account" | "directory">("account");
  
  // Account Profile State
  const [savingAccount, setSavingAccount] = useState(false);
  const [accountForm, setAccountForm] = useState({
    name: "System Admin",
    email: "",
    designation: "Systems Administrator",
    department: "Information & Communication Technology",
    phone: "+91 8588-283687",
    cabin: "Administrative Building, Room 204",
    bio: "Managing institutional web portal, academic services, notices and faculty databases for RGUKT RK Valley.",
    currentPassword: "",
    newPassword: "",
    confirmPassword: ""
  });

  // Directory State
  const [facultyList, setFacultyList] = useState<AdminFacultyItem[]>([]);
  const [directoryLoading, setDirectoryLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [departmentFilter, setDepartmentFilter] = useState("All");

  // Modal State for Add / Edit Faculty
  const [isFacultyModalOpen, setIsFacultyModalOpen] = useState(false);
  const [editingFacultyId, setEditingFacultyId] = useState<string | null>(null);
  const [savingFacultyMember, setSavingFacultyMember] = useState(false);
  const [facultyForm, setFacultyForm] = useState<Omit<AdminFacultyItem, "id">>({
    name: "",
    email: "",
    phone: "",
    designation: "Assistant Professor",
    department: "Computer Science & Engineering",
    qualification: "M.Tech., Ph.D",
    cabin: "",
    experience: "5+ Years",
    specialization: "",
    bio: ""
  });

  // Feedback notifications
  const [toastMessage, setToastMessage] = useState<{ text: string; type: "success" | "error" } | null>(null);

  const showToast = (text: string, type: "success" | "error" = "success") => {
    setToastMessage({ text, type });
    setTimeout(() => setToastMessage(null), 3500);
  };

  // Load User Data
  useEffect(() => {
    async function loadData() {
      if (user?.email) {
        setAccountForm(prev => ({ ...prev, email: user.email }));
        const profile = await getUserProfile(user.email);
        if (profile) {
          setAccountForm(prev => ({
            ...prev,
            name: profile.name || prev.name,
            email: profile.email || prev.email,
          }));
        }
      }

      // Load faculty list
      try {
        const records = await getFacultyRecords();
        setFacultyList(records);
      } catch (err) {
        console.error("Failed to load faculty records:", err);
      } finally {
        setDirectoryLoading(false);
      }
    }
    loadData();
  }, [user]);

  // Handle Account Profile Save
  const handleAccountSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (accountForm.newPassword) {
      if (accountForm.newPassword !== accountForm.confirmPassword) {
        showToast("New passwords do not match.", "error");
        return;
      }
      if (accountForm.newPassword.length < 6) {
        showToast("Password must be at least 6 characters.", "error");
        return;
      }
    }

    setSavingAccount(true);
    try {
      const res = await updateUserProfile({
        email: accountForm.email || user?.email || "",
        name: accountForm.name,
        currentPassword: accountForm.currentPassword || undefined,
        newPassword: accountForm.newPassword || undefined
      });

      if (res.success) {
        showToast(res.message, "success");
        setAccountForm(prev => ({
          ...prev,
          currentPassword: "",
          newPassword: "",
          confirmPassword: ""
        }));
      } else {
        showToast(res.message, "error");
      }
    } catch {
      showToast("An unexpected error occurred while saving profile.", "error");
    } finally {
      setSavingAccount(false);
    }
  };

  // Open Modal for Add
  const handleOpenAddFaculty = () => {
    setEditingFacultyId(null);
    setFacultyForm({
      name: "",
      email: "",
      phone: "+91 8588-",
      designation: "Assistant Professor",
      department: "Computer Science & Engineering",
      qualification: "M.Tech., Ph.D",
      cabin: "",
      experience: "5+ Years",
      specialization: "",
      bio: ""
    });
    setIsFacultyModalOpen(true);
  };

  // Open Modal for Edit
  const handleOpenEditFaculty = (item: AdminFacultyItem) => {
    setEditingFacultyId(item.id);
    setFacultyForm({
      name: item.name,
      email: item.email,
      phone: item.phone,
      designation: item.designation,
      department: item.department,
      qualification: item.qualification,
      cabin: item.cabin,
      experience: item.experience,
      specialization: item.specialization,
      bio: item.bio
    });
    setIsFacultyModalOpen(true);
  };

  // Save Faculty Modal Submit
  const handleFacultyFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!facultyForm.name || !facultyForm.email) {
      showToast("Please provide at least a name and email address.", "error");
      return;
    }

    setSavingFacultyMember(true);
    try {
      const res = await saveFacultyRecord({
        ...facultyForm,
        id: editingFacultyId || undefined
      });
      if (res.success) {
        showToast(editingFacultyId ? "Faculty member updated!" : "Faculty member added successfully!");
        setIsFacultyModalOpen(false);
        const updated = await getFacultyRecords();
        setFacultyList(updated);
      }
    } catch {
      showToast("Failed to save faculty record.", "error");
    } finally {
      setSavingFacultyMember(false);
    }
  };

  // Delete Faculty Member
  const handleDeleteFaculty = async (id: string, name: string) => {
    if (confirm(`Are you sure you want to remove ${name} from the faculty directory?`)) {
      try {
        await deleteFacultyRecord(id);
        showToast(`${name} was removed from the directory.`);
        const updated = await getFacultyRecords();
        setFacultyList(updated);
      } catch {
        showToast("Failed to delete faculty member.", "error");
      }
    }
  };

  // Filtered Faculty List
  const filteredFaculty = facultyList.filter(f => {
    const matchesSearch = 
      f.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      f.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
      f.designation.toLowerCase().includes(searchQuery.toLowerCase()) ||
      f.specialization.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesDept = departmentFilter === "All" || f.department === departmentFilter;
    return matchesSearch && matchesDept;
  });

  const departments = [
    "All",
    "Computer Science & Engineering",
    "Electronics & Communication Engineering",
    "Biological Sciences",
    "Mechanical Engineering",
    "Civil Engineering",
    "Chemical Engineering",
    "Metallurgical & Materials Engineering",
    "Mathematics & Sciences",
    "Humanities & Social Sciences"
  ];

  return (
    <div className="space-y-6 max-w-6xl mx-auto animate-fade-in">
      {/* Toast Notification */}
      <Toast message={toastMessage?.text || null} type={toastMessage?.type} />

      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 tracking-tight">Profile & Directory Management</h1>
          <p className="text-slate-500 text-sm mt-1">
            Manage your personal credentials, contact info, and institutional faculty member profiles.
          </p>
        </div>

        {/* Tab Toggle Buttons */}
        <div className="inline-flex p-1 bg-slate-300/80 rounded-xl">
          <button
            onClick={() => setActiveTab("account")}
            className={`flex items-center gap-2 px-4 py-2 text-sm font-semibold rounded-lg transition-all ${
              activeTab === "account"
                ? "bg-white text-slate-900 shadow-sm"
                : "text-slate-600 hover:text-slate-900"
            }`}
          >
            <User className="w-4 h-4" />
            <span>My Account Profile</span>
          </button>
          <button
            onClick={() => setActiveTab("directory")}
            className={`flex items-center gap-2 px-4 py-2 text-sm font-semibold rounded-lg transition-all ${
              activeTab === "directory"
                ? "bg-white text-slate-900 shadow-sm"
                : "text-slate-600 hover:text-slate-900"
            }`}
          >
            <Users className="w-4 h-4" />
            <span>Faculty Directory</span>
            <span className="text-xs bg-slate-100 text-slate-700 px-2 py-0.5 rounded-full font-bold">
              {facultyList.length}
            </span>
          </button>
        </div>
      </div>

      {/* TAB 1: MY ACCOUNT PROFILE */}
      {activeTab === "account" && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column: Quick Profile Card */}
          <div className="lg:col-span-1 space-y-6">
            <div className="bg-white rounded-3xl p-6 shadow-sm ring-1 ring-slate-200/60 text-center relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-red-800 to-red-500"></div>

              <div className="w-24 h-24 mx-auto rounded-full bg-gradient-to-br from-red-700 to-red-900 text-white flex items-center justify-center text-3xl font-extrabold shadow-lg shadow-red-950/20 ring-4 ring-red-50 mb-4 mt-2">
                {accountForm.name ? accountForm.name.charAt(0).toUpperCase() : "A"}
              </div>

              <h2 className="text-xl font-bold text-slate-900">{accountForm.name || "Administrator"}</h2>
              <p className="text-xs font-semibold text-slate-500 mt-0.5">{accountForm.email}</p>

              <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
                <span className="px-3 py-1 bg-red-100 text-red-800 text-xs font-bold rounded-full uppercase tracking-wider">
                  {role?.toUpperCase() || "ADMIN"}
                </span>
                <span className="px-3 py-1 bg-emerald-100 text-emerald-800 text-xs font-bold rounded-full flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                  Active Account
                </span>
              </div>

              <div className="border-t border-slate-100 mt-6 pt-6 text-left space-y-3.5 text-xs text-slate-600">
                <div className="flex items-center gap-2.5">
                  <Briefcase className="w-4 h-4 text-slate-400 flex-shrink-0" />
                  <span className="font-medium">{accountForm.designation}</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <Building className="w-4 h-4 text-slate-400 flex-shrink-0" />
                  <span>{accountForm.department}</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <MapPin className="w-4 h-4 text-slate-400 flex-shrink-0" />
                  <span>{accountForm.cabin}</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <Phone className="w-4 h-4 text-slate-400 flex-shrink-0" />
                  <span>{accountForm.phone}</span>
                </div>
              </div>
            </div>

            <div className="bg-blue-50 border border-blue-200 rounded-2xl p-5 text-xs text-blue-900 space-y-2">
              <h4 className="font-bold flex items-center gap-2 text-blue-950">
                <ShieldCheck className="w-4 h-4 text-blue-700" />
                Security Notice
              </h4>
              <p className="leading-relaxed">
                Changes saved here update your credentials and profile details in the secure PostgreSQL database. Always use a strong password with at least 6 characters.
              </p>
            </div>
          </div>

          {/* Right Column: Edit Profile Form */}
          <div className="lg:col-span-2">
            <form onSubmit={handleAccountSubmit} className="bg-white rounded-3xl p-8 shadow-sm ring-1 ring-slate-200/60 space-y-8">
              {/* Section 1: Personal Details */}
              <div>
                <h3 className="text-lg font-bold text-slate-900 border-b border-slate-100 pb-3 flex items-center gap-2">
                  <User className="w-5 h-5 text-red-700" />
                  Personal Information
                </h3>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mt-5">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                      Full Name
                    </label>
                    <input
                      type="text"
                      required
                      value={accountForm.name}
                      onChange={e => setAccountForm({ ...accountForm, name: e.target.value })}
                      className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-red-600 focus:bg-white transition-all"
                      placeholder="e.g. Dr. K. Srinivas Rao"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                      Email Address (Login ID)
                    </label>
                    <input
                      type="email"
                      disabled
                      value={accountForm.email}
                      className="w-full px-4 py-2.5 bg-slate-100 border border-slate-200 rounded-xl text-sm text-slate-500 cursor-not-allowed"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                      Designation
                    </label>
                    <input
                      type="text"
                      value={accountForm.designation}
                      onChange={e => setAccountForm({ ...accountForm, designation: e.target.value })}
                      className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-red-600 focus:bg-white transition-all"
                      placeholder="e.g. System Administrator"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                      Contact Phone
                    </label>
                    <input
                      type="text"
                      value={accountForm.phone}
                      onChange={e => setAccountForm({ ...accountForm, phone: e.target.value })}
                      className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-red-600 focus:bg-white transition-all"
                      placeholder="+91 8588-283687"
                    />
                  </div>

                  <div className="md:col-span-2">
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                      Department / Wing
                    </label>
                    <input
                      type="text"
                      value={accountForm.department}
                      onChange={e => setAccountForm({ ...accountForm, department: e.target.value })}
                      className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-red-600 focus:bg-white transition-all"
                      placeholder="e.g. Information Technology & Academic Affairs"
                    />
                  </div>

                  <div className="md:col-span-2">
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                      Office / Cabin Location
                    </label>
                    <input
                      type="text"
                      value={accountForm.cabin}
                      onChange={e => setAccountForm({ ...accountForm, cabin: e.target.value })}
                      className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-red-600 focus:bg-white transition-all"
                      placeholder="e.g. Administrative Block, Room 204"
                    />
                  </div>

                  <div className="md:col-span-2">
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                      Professional Bio
                    </label>
                    <textarea
                      rows={3}
                      value={accountForm.bio}
                      onChange={e => setAccountForm({ ...accountForm, bio: e.target.value })}
                      className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-red-600 focus:bg-white transition-all"
                      placeholder="Short summary of roles, responsibilities or focus..."
                    />
                  </div>
                </div>
              </div>

              {/* Section 2: Security & Password */}
              <div>
                <h3 className="text-lg font-bold text-slate-900 border-b border-slate-100 pb-3 flex items-center gap-2">
                  <KeyRound className="w-5 h-5 text-red-700" />
                  Security & Password
                </h3>
                <p className="text-xs text-slate-500 mt-1">
                  Fill in these fields only if you want to change your login password.
                </p>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mt-5">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                      Current Password
                    </label>
                    <input
                      type="password"
                      value={accountForm.currentPassword}
                      onChange={e => setAccountForm({ ...accountForm, currentPassword: e.target.value })}
                      className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-red-600 focus:bg-white transition-all"
                      placeholder="Current password"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                      New Password
                    </label>
                    <input
                      type="password"
                      value={accountForm.newPassword}
                      onChange={e => setAccountForm({ ...accountForm, newPassword: e.target.value })}
                      className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-red-600 focus:bg-white transition-all"
                      placeholder="Min 6 characters"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                      Confirm New Password
                    </label>
                    <input
                      type="password"
                      value={accountForm.confirmPassword}
                      onChange={e => setAccountForm({ ...accountForm, confirmPassword: e.target.value })}
                      className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-red-600 focus:bg-white transition-all"
                      placeholder="Confirm password"
                    />
                  </div>
                </div>
              </div>

              {/* Submit Button */}
              <div className="pt-4 flex justify-end">
                <button
                  type="submit"
                  disabled={savingAccount}
                  className="inline-flex items-center gap-2.5 px-6 py-3 bg-red-700 hover:bg-red-800 text-white font-semibold rounded-xl text-sm shadow-md transition-all active:scale-95 disabled:opacity-60"
                >
                  <Save className={`w-4 h-4 ${savingAccount ? "animate-spin" : ""}`} />
                  <span>{savingAccount ? "Saving Changes..." : "Save Profile Changes"}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* TAB 2: FACULTY DIRECTORY */}
      {activeTab === "directory" && (
        <div className="space-y-6">
          {/* Top Actions: Search + Filter + Add Button */}
          <div className="bg-white rounded-2xl p-5 shadow-sm ring-1 ring-slate-200/60 flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex flex-1 flex-col sm:flex-row items-center gap-3 w-full">
              <div className="relative flex-1 w-full">
                <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
                <input
                  type="text"
                  placeholder="Search faculty by name, email, designation..."
                  value={searchQuery}
                  onChange={e => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-red-600 focus:bg-white"
                />
              </div>

              <select
                value={departmentFilter}
                onChange={e => setDepartmentFilter(e.target.value)}
                className="w-full sm:w-64 px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-red-600"
              >
                {departments.map(d => (
                  <option key={d} value={d}>
                    {d === "All" ? "All Departments" : d}
                  </option>
                ))}
              </select>
            </div>

            <button
              onClick={handleOpenAddFaculty}
              className="w-full md:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-red-700 hover:bg-red-800 text-white font-semibold rounded-xl text-sm shadow-sm transition-all whitespace-nowrap"
            >
              <Plus className="w-4 h-4" />
              <span>Add Faculty Member</span>
            </button>
          </div>

          {directoryLoading ? (
            <div className="p-12 text-center text-slate-500 bg-white rounded-2xl">
              Loading faculty directory...
            </div>
          ) : filteredFaculty.length === 0 ? (
            <div className="bg-white rounded-2xl p-12 text-center ring-1 ring-slate-200/50">
              <Users className="w-12 h-12 text-slate-300 mx-auto mb-3" />
              <h3 className="text-lg font-bold text-slate-700">No faculty members found</h3>
              <p className="text-slate-400 text-sm mt-1 max-w-md mx-auto">
                No profiles match your current search or filter. Click &quot;Add Faculty Member&quot; to add a new profile.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredFaculty.map(fac => (
                <div
                  key={fac.id}
                  className="bg-white rounded-2xl p-6 shadow-sm ring-1 ring-slate-200/60 hover:shadow-md transition-all flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-red-600 to-red-800 text-white flex items-center justify-center font-bold text-lg flex-shrink-0 shadow-sm">
                        {fac.name ? fac.name.charAt(0) : "F"}
                      </div>
                      <div className="flex-1 min-w-0">
                        <h4 className="font-bold text-slate-900 text-base leading-snug truncate">
                          {fac.name}
                        </h4>
                        <p className="text-xs text-red-700 font-semibold truncate mt-0.5">
                          {fac.designation}
                        </p>
                        <span className="inline-block mt-1 text-[11px] px-2 py-0.5 bg-slate-100 text-slate-600 rounded-md font-medium">
                          {fac.qualification}
                        </span>
                      </div>
                    </div>

                    <div className="mt-4 pt-4 border-t border-slate-100 text-xs space-y-2 text-slate-600">
                      <div className="flex items-center gap-2">
                        <Building className="w-3.5 h-3.5 text-slate-400 flex-shrink-0" />
                        <span className="truncate">{fac.department}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Mail className="w-3.5 h-3.5 text-slate-400 flex-shrink-0" />
                        <a href={`mailto:${fac.email}`} className="truncate text-blue-600 hover:underline">
                          {fac.email}
                        </a>
                      </div>
                      <div className="flex items-center gap-2">
                        <Phone className="w-3.5 h-3.5 text-slate-400 flex-shrink-0" />
                        <span>{fac.phone || "N/A"}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <MapPin className="w-3.5 h-3.5 text-slate-400 flex-shrink-0" />
                        <span className="truncate">{fac.cabin || "Main Campus"}</span>
                      </div>
                    </div>

                    {fac.specialization && (
                      <p className="mt-3 text-xs text-slate-500 bg-slate-50 p-2.5 rounded-lg line-clamp-2">
                        <span className="font-semibold text-slate-700">Area: </span>
                        {fac.specialization}
                      </p>
                    )}
                  </div>

                  <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-end gap-2">
                    <button
                      onClick={() => handleOpenEditFaculty(fac)}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-100 rounded-lg transition-colors"
                    >
                      <Edit3 className="w-3.5 h-3.5" />
                      Edit
                    </button>
                    <button
                      onClick={() => handleDeleteFaculty(fac.id, fac.name)}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* MODAL: ADD / EDIT FACULTY */}
      <Modal
        isOpen={isFacultyModalOpen}
        onClose={() => setIsFacultyModalOpen(false)}
        title={editingFacultyId ? "Edit Faculty Profile" : "Add New Faculty Member"}
      >
        <form onSubmit={handleFacultyFormSubmit} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                Full Name *
              </label>
              <input
                type="text"
                required
                value={facultyForm.name}
                onChange={e => setFacultyForm({ ...facultyForm, name: e.target.value })}
                className="w-full px-3.5 py-2 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-red-600"
                placeholder="e.g. Dr. K. Srinivas Rao"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                Official Email *
              </label>
              <input
                type="email"
                required
                value={facultyForm.email}
                onChange={e => setFacultyForm({ ...facultyForm, email: e.target.value })}
                className="w-full px-3.5 py-2 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-red-600"
                placeholder="name@rguktrkv.ac.in"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                Designation
              </label>
              <input
                type="text"
                value={facultyForm.designation}
                onChange={e => setFacultyForm({ ...facultyForm, designation: e.target.value })}
                className="w-full px-3.5 py-2 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-red-600"
                placeholder="e.g. Assistant Professor, HoD"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                Department
              </label>
              <select
                value={facultyForm.department}
                onChange={e => setFacultyForm({ ...facultyForm, department: e.target.value })}
                className="w-full px-3.5 py-2 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-red-600"
              >
                {departments.filter(d => d !== "All").map(d => (
                  <option key={d} value={d}>{d}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                Qualifications
              </label>
              <input
                type="text"
                value={facultyForm.qualification}
                onChange={e => setFacultyForm({ ...facultyForm, qualification: e.target.value })}
                className="w-full px-3.5 py-2 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-red-600"
                placeholder="e.g. M.Tech., Ph.D (IIT Madras)"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                Contact Phone
              </label>
              <input
                type="text"
                value={facultyForm.phone}
                onChange={e => setFacultyForm({ ...facultyForm, phone: e.target.value })}
                className="w-full px-3.5 py-2 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-red-600"
                placeholder="+91 8588-283687"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                Office / Cabin Room
              </label>
              <input
                type="text"
                value={facultyForm.cabin}
                onChange={e => setFacultyForm({ ...facultyForm, cabin: e.target.value })}
                className="w-full px-3.5 py-2 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-red-600"
                placeholder="e.g. CSE Block Room 304"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                Experience
              </label>
              <input
                type="text"
                value={facultyForm.experience}
                onChange={e => setFacultyForm({ ...facultyForm, experience: e.target.value })}
                className="w-full px-3.5 py-2 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-red-600"
                placeholder="e.g. 10+ Years"
              />
            </div>

            <div className="md:col-span-2">
              <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                Specialization / Research Areas
              </label>
              <input
                type="text"
                value={facultyForm.specialization}
                onChange={e => setFacultyForm({ ...facultyForm, specialization: e.target.value })}
                className="w-full px-3.5 py-2 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-red-600"
                placeholder="e.g. Artificial Intelligence, Cryptography, Machine Learning"
              />
            </div>

            <div className="md:col-span-2">
              <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                Short Biography
              </label>
              <textarea
                rows={3}
                value={facultyForm.bio}
                onChange={e => setFacultyForm({ ...facultyForm, bio: e.target.value })}
                className="w-full px-3.5 py-2 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-red-600"
                placeholder="Brief summary of achievements, publications or research..."
              />
            </div>
          </div>

          <div className="pt-4 border-t border-slate-100 flex justify-end gap-3">
            <button
              type="button"
              onClick={() => setIsFacultyModalOpen(false)}
              className="px-4 py-2 border border-slate-200 text-slate-700 rounded-xl text-sm font-semibold hover:bg-slate-50 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={savingFacultyMember}
              className="px-5 py-2 bg-red-700 hover:bg-red-800 text-white rounded-xl text-sm font-semibold shadow-sm transition-all disabled:opacity-60"
            >
              {savingFacultyMember ? "Saving..." : editingFacultyId ? "Update Profile" : "Add Faculty Member"}
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
