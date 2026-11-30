"use client";

import React, { useState, useEffect } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { 
  User, 
  Users, 
  ShieldCheck, 
  Mail, 
  Phone, 
  Building, 
  MapPin, 
  Briefcase, 
  Search, 
  Plus, 
  Edit3, 
  Trash2, 
  Save, 
  BookOpen, 
  GraduationCap, 
  Clock, 
  Sparkles,
  ArrowLeft,
  Check,
  CheckCircle2,
  ExternalLink,
  ChevronRight
} from "lucide-react";
import { 
  getUserProfile, 
  updateUserProfile, 
  getFacultyRecords, 
  saveFacultyRecord, 
  deleteFacultyRecord,
  type AdminFacultyItem,
  type CustomFacultySection
} from "../actions/profile";
import Toast from "@/components/Toast";
import CustomSectionsBuilder from "@/components/CustomSectionsBuilder";

interface FacultyFormData {
  name: string;
  email: string;
  phone: string;
  designation: string;
  department: string;
  departmentId?: string;
  qualification: string;
  almaMater: string;
  cabin: string;
  experience: string;
  specialization: string;
  bio: string;
  publicationsCount: number;
  patentsCount: number;
  officeHours: string;
  isHod: boolean;
  gender: "m" | "f";
  image: string;
  coursesTaught: string;
  researchAreas: string;
  educationDetails: string;
  teachingExperience: string;
  researchExperience: string;
  administrativePositions: string;
  customSections: CustomFacultySection[];
}

const INITIAL_FORM: FacultyFormData = {
  name: "",
  email: "",
  phone: "+91 8588-",
  designation: "Assistant Professor",
  department: "Computer Science and Engineering",
  departmentId: "cse",
  qualification: "M.Tech., Ph.D",
  almaMater: "",
  cabin: "",
  experience: "5+ Years",
  specialization: "",
  bio: "",
  publicationsCount: 0,
  patentsCount: 0,
  officeHours: "Mon-Fri: 10:00 AM - 5:00 PM",
  isHod: false,
  gender: "m",
  image: "",
  coursesTaught: "",
  researchAreas: "",
  educationDetails: "",
  teachingExperience: "",
  researchExperience: "",
  administrativePositions: "",
  customSections: []
};

export default function FacultyProfilePage() {
  const { user, role } = useAuth();
  const isAdmin = role === "admin";
  const [activeTab, setActiveTab] = useState<"account" | "directory">("directory");
  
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

  // In-Screen Edit / Add Mode (Same Screen, No Popups!)
  const [isEditingOnScreen, setIsEditingOnScreen] = useState(false);
  const [editingFacultyId, setEditingFacultyId] = useState<string | null>(null);
  const [savingFacultyMember, setSavingFacultyMember] = useState(false);
  const [facultyForm, setFacultyForm] = useState<FacultyFormData>(INITIAL_FORM);

  // Feedback notifications (Right side bottom of screen)
  const [toastMessage, setToastMessage] = useState<{ text: string; type: "success" | "error"; title?: string } | null>(null);

  const showToast = (text: string, type: "success" | "error" = "success", title?: string) => {
    setToastMessage({ text, type, title });
  };

  // Load User and Faculty Data
  useEffect(() => {
    async function loadData() {
      let loadedName = "";
      if (user?.email) {
        setAccountForm(prev => ({ ...prev, email: user.email }));
        const profile = await getUserProfile(user.email);
        if (profile) {
          loadedName = profile.name || "";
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

        if (role === "faculty" && user?.email) {
          const mine = records.find(
            (r) => r.email?.trim().toLowerCase() === user.email.trim().toLowerCase()
          );
          if (mine) {
            handleOpenEditFaculty(mine);
          } else {
            setEditingFacultyId(null);
            setFacultyForm({
              ...INITIAL_FORM,
              email: user.email,
              name: loadedName || "Demo Faculty",
              customSections: []
            });
            setIsEditingOnScreen(true);
          }
          setActiveTab("directory");
        }
      } catch (err) {
        console.error("Failed to load faculty records:", err);
      } finally {
        setDirectoryLoading(false);
      }
    }
    loadData();
  }, [user, role]);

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
        showToast(res.message || "Account profile updated successfully.", "success", "Profile Saved");
        setAccountForm(prev => ({
          ...prev,
          currentPassword: "",
          newPassword: "",
          confirmPassword: ""
        }));
      } else {
        showToast(res.message, "error", "Save Failed");
      }
    } catch {
      showToast("An unexpected error occurred while saving profile.", "error", "Error");
    } finally {
      setSavingAccount(false);
    }
  };

  // Open Same-Screen Editor for Add
  const handleOpenAddFaculty = () => {
    setEditingFacultyId(null);
    setFacultyForm(INITIAL_FORM);
    setIsEditingOnScreen(true);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // Open Same-Screen Editor for Edit
  const handleOpenEditFaculty = (item: AdminFacultyItem) => {
    setEditingFacultyId(item.id);
    setFacultyForm({
      name: item.name || "",
      email: item.email || "",
      phone: item.phone || "",
      designation: item.designation || "Assistant Professor",
      department: item.department || "Computer Science and Engineering",
      departmentId: item.departmentId || "",
      qualification: item.qualification || "",
      almaMater: item.almaMater || "",
      cabin: item.cabin || "",
      experience: item.experience || "",
      specialization: item.specialization || "",
      bio: item.bio || "",
      publicationsCount: item.publicationsCount || 0,
      patentsCount: item.patentsCount || 0,
      officeHours: item.officeHours || "Mon-Fri: 10:00 AM - 5:00 PM",
      isHod: Boolean(item.isHod),
      gender: item.gender || "m",
      image: item.image || "",
      coursesTaught: Array.isArray(item.coursesTaught) ? item.coursesTaught.join(", ") : "",
      researchAreas: Array.isArray(item.researchAreas) ? item.researchAreas.join(", ") : "",
      educationDetails: item.educationDetails || "",
      teachingExperience: item.teachingExperience || "",
      researchExperience: item.researchExperience || "",
      administrativePositions: item.administrativePositions || "",
      customSections: Array.isArray(item.customSections) ? item.customSections : []
    });
    setIsEditingOnScreen(true);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // Close Same-Screen Editor
  const handleCloseEditor = () => {
    setIsEditingOnScreen(false);
    setEditingFacultyId(null);
  };

  // Save Faculty Form Submit
  const handleFacultyFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!facultyForm.name.trim() || !facultyForm.email.trim()) {
      showToast("Please provide at least a faculty name and official email.", "error");
      return;
    }

    setSavingFacultyMember(true);
    try {
      const coursesArray = facultyForm.coursesTaught
        .split(",")
        .map(s => s.trim())
        .filter(Boolean);
        
      const researchArray = facultyForm.researchAreas
        .split(",")
        .map(s => s.trim())
        .filter(Boolean);

      const res = await saveFacultyRecord({
        ...facultyForm,
        coursesTaught: coursesArray,
        researchAreas: researchArray,
        publicationsCount: Number(facultyForm.publicationsCount || 0),
        patentsCount: Number(facultyForm.patentsCount || 0),
        customSections: facultyForm.customSections,
        id: editingFacultyId || undefined
      });

      if (res.success) {
        showToast(
          editingFacultyId 
            ? `${facultyForm.name || "Faculty profile"} updated successfully and synchronized live with the main website!` 
            : `${facultyForm.name || "Faculty profile"} created successfully and synchronized live with the main website!`,
          "success",
          "Profile Updated Successfully!"
        );
        if (isAdmin) {
          setIsEditingOnScreen(false);
          setEditingFacultyId(null);
        } else {
          if (res.item?.id) setEditingFacultyId(res.item.id);
          setIsEditingOnScreen(true);
        }
        const updated = await getFacultyRecords();
        setFacultyList(updated);
      }
    } catch {
      showToast("Failed to save faculty record. Please try again.", "error", "Save Failed");
    } finally {
      setSavingFacultyMember(false);
    }
  };

  // Delete Faculty Member
  const handleDeleteFaculty = async (id: string, name: string) => {
    if (!confirm(`Are you sure you want to remove ${name} from institutional records? This change will reflect on the live website.`)) {
      return;
    }

    try {
      const res = await deleteFacultyRecord(id);
      if (res.success) {
        showToast(`${name} was successfully removed and unlinked from the main website.`, "success", "Faculty Removed");
        setFacultyList(prev => prev.filter(f => f.id !== id));
        if (editingFacultyId === id) {
          setIsEditingOnScreen(false);
          setEditingFacultyId(null);
        }
      }
    } catch {
      showToast("Failed to delete record.", "error", "Delete Failed");
    }
  };

  // Departments list for filter and dropdowns
  const departments = [
    "All",
    "Artificial Intelligence and Machine Learning",
    "Chemical Engineering",
    "Civil Engineering",
    "Computer Science and Engineering",
    "Electrical and Electronics Engineering",
    "Electronics and Communications Engineering",
    "Mechanical Engineering",
    "Metallurgical & Materials Engineering",
    "Mathematics",
    "Physics",
    "Chemistry",
    "Bio-Sciences",
    "Humanities & Social Sciences"
  ];

  // Filtered Faculty List
  const filteredFaculty = facultyList.filter(f => {
    const q = searchQuery.toLowerCase();
    const matchesSearch = 
      !q ||
      f.name.toLowerCase().includes(q) ||
      f.email.toLowerCase().includes(q) ||
      f.designation.toLowerCase().includes(q) ||
      f.specialization.toLowerCase().includes(q) ||
      (f.qualification && f.qualification.toLowerCase().includes(q)) ||
      (f.department && f.department.toLowerCase().includes(q));

    const matchesDept = 
      departmentFilter === "All" || 
      f.department === departmentFilter ||
      (departmentFilter === "Civil Engineering" && (f.department === "Civil" || f.departmentId === "ce" || f.departmentId === "civil")) ||
      (departmentFilter === "Bio-Sciences" && (f.department === "Biological Sciences" || f.departmentId === "bio")) ||
      (departmentFilter === "Computer Science and Engineering" && (f.department === "Computer Science & Engineering" || f.departmentId === "cse")) ||
      (departmentFilter === "Electronics and Communications Engineering" && (f.department === "Electronics & Communication Engineering" || f.departmentId === "ece")) ||
      (departmentFilter === "Electrical and Electronics Engineering" && (f.department === "Electrical & Electronics Engineering" || f.departmentId === "eee"));

    return matchesSearch && matchesDept;
  });

  return (
    <div className="space-y-6 max-w-7xl mx-auto animate-fade-in pb-16">
      {/* Toast Notification at Right Side Bottom of Screen */}
      <Toast 
        message={toastMessage?.text || null} 
        type={toastMessage?.type} 
        title={toastMessage?.title}
        onClose={() => setToastMessage(null)} 
      />

      {/* Main Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 tracking-tight">
            {isAdmin ? "Faculty Directory & Profiles" : "My Faculty Profile"}
          </h1>
          <p className="text-slate-500 text-sm mt-1">
            {isAdmin
              ? "Manage institutional faculty records. Updates saved here synchronize immediately with the live RGUKT website."
              : "Update your faculty profile details. Changes saved here appear immediately on the live RGUKT website."}
          </p>
        </div>

        {/* Tab Toggle Buttons */}
        <div className="inline-flex p-1 bg-slate-300/80 rounded-xl">
          <button
            type="button"
            onClick={() => {
              setActiveTab("directory");
              setIsEditingOnScreen(!isAdmin);
            }}
            className={`px-5 py-2.5 rounded-lg text-sm font-semibold transition-all flex items-center gap-2 cursor-pointer ${
              activeTab === "directory" && (isAdmin ? !isEditingOnScreen : true)
                ? "bg-white text-slate-900 shadow-sm"
                : "text-slate-700 hover:text-slate-900"
            }`}
          >
            <Users className="w-4 h-4 text-red-700" />
            <span>{isAdmin ? "Faculty Directory" : "My Faculty Profile"}</span>
            {isAdmin && (
              <span className="ml-1 text-xs px-2 py-0.5 rounded-full bg-red-100 text-red-800 font-bold">
                {facultyList.length}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={() => {
              setActiveTab("account");
              if (isAdmin) setIsEditingOnScreen(false);
            }}
            className={`px-5 py-2.5 rounded-lg text-sm font-semibold transition-all flex items-center gap-2 cursor-pointer ${
              activeTab === "account"
                ? "bg-white text-slate-900 shadow-sm"
                : "text-slate-700 hover:text-slate-900"
            }`}
          >
            <User className="w-4 h-4 text-slate-500" />
            <span>{isAdmin ? "My Account Profile" : "Account & Password"}</span>
          </button>
        </div>
      </div>

      {/* ========================================================================= */}
      {/* VIEW 1: SAME-SCREEN IN-PLACE FACULTY PROFILE EDITOR */}
      {/* ========================================================================= */}
      {activeTab === "directory" && isEditingOnScreen && (
        <div className="space-y-6 animate-scale-in">
          {/* Editor Header Navigation & Quick Actions */}
          <div className="bg-white rounded-2xl p-5 shadow-sm ring-1 ring-slate-200/80 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              {isAdmin && (
                <>
                  <button
                    type="button"
                    onClick={handleCloseEditor}
                    className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-sm font-bold text-slate-700 hover:bg-slate-100 border border-slate-200 transition-colors cursor-pointer"
                  >
                    <ArrowLeft className="w-4 h-4 text-slate-600" />
                    <span>Back to Directory</span>
                  </button>

                  <div className="h-6 w-px bg-slate-200 hidden sm:block" />
                </>
              )}

              <div>
                <div className="flex items-center gap-2">
                  <h2 className="text-xl font-bold text-slate-900">
                    {editingFacultyId ? `Edit: ${facultyForm.name || "Faculty Profile"}` : "Add New Faculty Member"}
                  </h2>
                  {facultyForm.isHod && (
                    <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-amber-100 text-amber-800 uppercase tracking-wider">
                      HoD
                    </span>
                  )}
                </div>
                <div className="flex items-center gap-2 text-xs text-slate-500 mt-0.5">
                  <span className="inline-block w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                  <span>Edits save in real-time to both Admin Panel and Main Website</span>
                </div>
              </div>
            </div>

            {/* Top Action Buttons */}
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={handleCloseEditor}
                className="px-4 py-2 text-sm font-semibold text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-xl transition-colors cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleFacultyFormSubmit}
                disabled={savingFacultyMember}
                className="inline-flex items-center gap-2 px-6 py-2.5 bg-[#85060A] hover:bg-[#6E0307] text-white rounded-xl text-sm font-semibold shadow-md transition-all active:scale-95 disabled:opacity-60 cursor-pointer"
              >
                <Save className={`w-4 h-4 ${savingFacultyMember ? "animate-spin" : ""}`} />
                <span>{savingFacultyMember ? "Saving & Syncing..." : "Update & Sync to Main Site"}</span>
              </button>
            </div>
          </div>

          {/* Editor Form */}
          <form onSubmit={handleFacultyFormSubmit} className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              
              {/* Left Column: Identity & Contact Card */}
              <div className="lg:col-span-1 space-y-6">
                <div className="bg-white rounded-2xl p-6 shadow-sm ring-1 ring-slate-200/80 space-y-5">
                  <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider flex items-center gap-2 border-b border-slate-100 pb-3">
                    <User className="w-4 h-4 text-red-700" />
                    1. Identity &amp; Portrait
                  </h3>

                  {/* Photo Preview & Input */}
                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase mb-2">
                      Profile Photograph
                    </label>
                    <div className="flex items-start gap-4 p-3 bg-slate-50 rounded-xl border border-slate-200">
                      <div className="w-20 h-24 rounded-xl bg-slate-100 border border-slate-200 overflow-hidden flex-shrink-0 flex items-center justify-center shadow-sm relative">
                        {facultyForm.image ? (
                          <img 
                            src={facultyForm.image.startsWith("/") ? facultyForm.image : `/${facultyForm.image}`} 
                            alt="Preview" 
                            className="w-full h-full object-cover object-top"
                            onError={(e) => {
                              e.currentTarget.style.display = 'none';
                            }}
                          />
                        ) : null}
                        <div 
                          className="w-full h-full bg-gradient-to-br from-[#85060A] to-[#500305] text-white flex items-center justify-center font-bold text-2xl select-none"
                          style={{ display: facultyForm.image ? 'none' : 'flex' }}
                        >
                          {facultyForm.name ? facultyForm.name.replace(/^(Dr.|Mr.|Mrs.|Ms.)s*/i, '').charAt(0) : "F"}
                        </div>
                      </div>

                      <div className="flex-1 min-w-0">
                        <input
                          type="text"
                          value={facultyForm.image}
                          onChange={e => setFacultyForm({ ...facultyForm, image: e.target.value })}
                          className="w-full px-3 py-2 border border-slate-200 rounded-lg text-xs focus:outline-none focus:ring-2 focus:ring-[#85060A] bg-white"
                          placeholder="/images/faculty_name.jpg"
                        />
                        <p className="text-[11px] text-slate-500 mt-1.5 leading-snug">
                          Enter relative path (e.g. <code>/images/filename.jpg</code>) or a direct image URL.
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Full Name */}
                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={facultyForm.name}
                      onChange={e => setFacultyForm({ ...facultyForm, name: e.target.value })}
                      className="w-full px-3.5 py-2.5 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#85060A]"
                      placeholder="e.g. Dr. A. Job Roger Binny"
                    />
                  </div>

                  {/* Official Email */}
                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                      Official Email *
                    </label>
                    <input
                      type="email"
                      required
                      value={facultyForm.email}
                      onChange={e => setFacultyForm({ ...facultyForm, email: e.target.value })}
                      className="w-full px-3.5 py-2.5 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#85060A]"
                      placeholder="name@rguktrkv.ac.in"
                    />
                  </div>

                  {/* Department */}
                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                      Department *
                    </label>
                    <select
                      value={facultyForm.department}
                      onChange={e => setFacultyForm({ ...facultyForm, department: e.target.value })}
                      className="w-full px-3.5 py-2.5 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#85060A] bg-white"
                    >
                      {departments.filter(d => d !== "All").map(d => (
                        <option key={d} value={d}>{d}</option>
                      ))}
                    </select>
                  </div>

                  {/* Designation */}
                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                      Designation
                    </label>
                    <input
                      type="text"
                      value={facultyForm.designation}
                      onChange={e => setFacultyForm({ ...facultyForm, designation: e.target.value })}
                      className="w-full px-3.5 py-2.5 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#85060A]"
                      placeholder="e.g. Associate Professor & HoD"
                    />
                  </div>

                  {/* Contact Phone & Cabin */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                        Phone
                      </label>
                      <input
                        type="text"
                        value={facultyForm.phone}
                        onChange={e => setFacultyForm({ ...facultyForm, phone: e.target.value })}
                        className="w-full px-3.5 py-2.5 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#85060A]"
                        placeholder="+91 8588-"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                        Cabin / Room
                      </label>
                      <input
                        type="text"
                        value={facultyForm.cabin}
                        onChange={e => setFacultyForm({ ...facultyForm, cabin: e.target.value })}
                        className="w-full px-3.5 py-2.5 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#85060A]"
                        placeholder="Cabin HOD-01"
                      />
                    </div>
                  </div>

                  {/* HOD & Gender */}
                  <div className="pt-2 border-t border-slate-100 flex items-center justify-between">
                    <label className="inline-flex items-center gap-2 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={facultyForm.isHod}
                        onChange={e => setFacultyForm({ ...facultyForm, isHod: e.target.checked })}
                        className="w-4 h-4 text-red-700 rounded border-slate-300 focus:ring-red-600"
                      />
                      <span className="text-xs font-bold text-slate-800 uppercase">
                        Head of Dept (HoD)
                      </span>
                    </label>

                    <div className="flex items-center gap-3">
                      <label className="inline-flex items-center gap-1.5 cursor-pointer text-xs text-slate-700">
                        <input
                          type="radio"
                          name="form-gender"
                          value="m"
                          checked={facultyForm.gender === "m"}
                          onChange={() => setFacultyForm({ ...facultyForm, gender: "m" })}
                        />
                        Male
                      </label>
                      <label className="inline-flex items-center gap-1.5 cursor-pointer text-xs text-slate-700">
                        <input
                          type="radio"
                          name="form-gender"
                          value="f"
                          checked={facultyForm.gender === "f"}
                          onChange={() => setFacultyForm({ ...facultyForm, gender: "f" })}
                        />
                        Female
                      </label>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Column: Academic Credentials & Extended Details */}
              <div className="lg:col-span-2 space-y-6">
                {/* Academic Credentials Card */}
                <div className="bg-white rounded-2xl p-6 shadow-sm ring-1 ring-slate-200/80 space-y-5">
                  <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider flex items-center gap-2 border-b border-slate-100 pb-3">
                    <GraduationCap className="w-4 h-4 text-red-700" />
                    2. Academic Credentials &amp; Specialization
                  </h3>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                        Qualifications
                      </label>
                      <input
                        type="text"
                        value={facultyForm.qualification}
                        onChange={e => setFacultyForm({ ...facultyForm, qualification: e.target.value })}
                        className="w-full px-3.5 py-2.5 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#85060A]"
                        placeholder="e.g. M.Sc., B.Ed., Ph.D"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                        Alma Mater / University
                      </label>
                      <input
                        type="text"
                        value={facultyForm.almaMater}
                        onChange={e => setFacultyForm({ ...facultyForm, almaMater: e.target.value })}
                        className="w-full px-3.5 py-2.5 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#85060A]"
                        placeholder="e.g. Sri Venkateswara University"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                        Teaching Experience
                      </label>
                      <input
                        type="text"
                        value={facultyForm.experience}
                        onChange={e => setFacultyForm({ ...facultyForm, experience: e.target.value })}
                        className="w-full px-3.5 py-2.5 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#85060A]"
                        placeholder="e.g. 17+ Years"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                        Consultation Hours
                      </label>
                      <input
                        type="text"
                        value={facultyForm.officeHours}
                        onChange={e => setFacultyForm({ ...facultyForm, officeHours: e.target.value })}
                        className="w-full px-3.5 py-2.5 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#85060A]"
                        placeholder="Mon-Fri: 10:00 AM - 5:00 PM"
                      />
                    </div>

                    <div className="md:col-span-2">
                      <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                        Primary Specialization
                      </label>
                      <input
                        type="text"
                        value={facultyForm.specialization}
                        onChange={e => setFacultyForm({ ...facultyForm, specialization: e.target.value })}
                        className="w-full px-3.5 py-2.5 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#85060A]"
                        placeholder="e.g. Botany-Biodiversity, Plant Systematics & Phytomedicine"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                        Publications Count
                      </label>
                      <input
                        type="number"
                        min="0"
                        value={facultyForm.publicationsCount}
                        onChange={e => setFacultyForm({ ...facultyForm, publicationsCount: Number(e.target.value) })}
                        className="w-full px-3.5 py-2.5 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#85060A]"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                        Patents Count
                      </label>
                      <input
                        type="number"
                        min="0"
                        value={facultyForm.patentsCount}
                        onChange={e => setFacultyForm({ ...facultyForm, patentsCount: Number(e.target.value) })}
                        className="w-full px-3.5 py-2.5 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#85060A]"
                      />
                    </div>

                    <div className="md:col-span-2">
                      <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                        Research Areas (comma-separated)
                      </label>
                      <input
                        type="text"
                        value={facultyForm.researchAreas}
                        onChange={e => setFacultyForm({ ...facultyForm, researchAreas: e.target.value })}
                        className="w-full px-3.5 py-2.5 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#85060A]"
                        placeholder="Plant Systematics, Angiosperm Taxonomy, Biodiversity, Phytomedicine"
                      />
                      {facultyForm.researchAreas && (
                        <div className="flex flex-wrap gap-1.5 mt-2">
                          {facultyForm.researchAreas.split(",").map(s => s.trim()).filter(Boolean).map((tag, i) => (
                            <span key={i} className="text-[11px] px-2.5 py-1 rounded-md bg-slate-100 text-slate-700 font-medium">
                              {tag}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>

                    <div className="md:col-span-2">
                      <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                        Courses Taught (comma-separated)
                      </label>
                      <input
                        type="text"
                        value={facultyForm.coursesTaught}
                        onChange={e => setFacultyForm({ ...facultyForm, coursesTaught: e.target.value })}
                        className="w-full px-3.5 py-2.5 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#85060A]"
                        placeholder="Biology for Engineers, Environmental Science, Biodiversity Conservation"
                      />
                      {facultyForm.coursesTaught && (
                        <div className="flex flex-wrap gap-1.5 mt-2">
                          {facultyForm.coursesTaught.split(",").map(s => s.trim()).filter(Boolean).map((tag, i) => (
                            <span key={i} className="text-[11px] px-2.5 py-1 rounded-md bg-red-50 text-red-800 font-medium border border-red-100">
                              {tag}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                {/* Biography & Institutional Records Card */}
                <div className="bg-white rounded-2xl p-6 shadow-sm ring-1 ring-slate-200/80 space-y-5">
                  <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider flex items-center gap-2 border-b border-slate-100 pb-3">
                    <Sparkles className="w-4 h-4 text-red-700" />
                    3. Biography &amp; Extended Details
                  </h3>

                  <div className="space-y-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                        Biography Overview
                      </label>
                      <textarea
                        rows={3}
                        value={facultyForm.bio}
                        onChange={e => setFacultyForm({ ...facultyForm, bio: e.target.value })}
                        className="w-full px-3.5 py-2.5 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#85060A]"
                        placeholder="Summary of experience, tenure at RGUKT, and academic achievements..."
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                        Education Details (Degrees, Universities, Years)
                      </label>
                      <textarea
                        rows={2}
                        value={facultyForm.educationDetails}
                        onChange={e => setFacultyForm({ ...facultyForm, educationDetails: e.target.value })}
                        className="w-full px-3.5 py-2.5 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#85060A]"
                        placeholder="Doctoral Degree from Sri Venkateswara University (2014)..."
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                        Administrative Positions Held
                      </label>
                      <textarea
                        rows={2}
                        value={facultyForm.administrativePositions}
                        onChange={e => setFacultyForm({ ...facultyForm, administrativePositions: e.target.value })}
                        className="w-full px-3.5 py-2.5 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#85060A]"
                        placeholder="e.g. Head of the Department, Coordinator of EBS, Warden..."
                      />
                    </div>
                  </div>
                </div>

                <CustomSectionsBuilder
                  sections={facultyForm.customSections}
                  onChange={(customSections) =>
                    setFacultyForm((prev) => ({ ...prev, customSections }))
                  }
                />
              </div>
            </div>

            {/* Bottom Actions Banner */}
            <div className="bg-white rounded-2xl p-5 shadow-sm ring-1 ring-slate-200/80 flex items-center justify-between gap-4">
              <button
                type="button"
                onClick={handleCloseEditor}
                className="px-5 py-2.5 border border-slate-200 text-slate-700 rounded-xl text-sm font-semibold hover:bg-slate-50 transition-colors cursor-pointer"
              >
                Cancel &amp; Discard
              </button>

              <button
                type="submit"
                disabled={savingFacultyMember}
                className="inline-flex items-center gap-2.5 px-8 py-3 bg-[#85060A] hover:bg-[#6E0307] text-white rounded-xl text-sm font-semibold shadow-md transition-all active:scale-95 disabled:opacity-60 cursor-pointer"
              >
                <Save className={`w-4 h-4 ${savingFacultyMember ? "animate-spin" : ""}`} />
                <span>{savingFacultyMember ? "Saving & Syncing..." : "Update & Sync to Main Site"}</span>
              </button>
            </div>
          </form>
        </div>
      )}

      {/* ========================================================================= */}
      {/* VIEW 2: FACULTY DIRECTORY GRID (WHEN NOT EDITING) */}
      {/* ========================================================================= */}
      {isAdmin && activeTab === "directory" && !isEditingOnScreen && (
        <div className="space-y-6">
          {/* Controls Bar: Search, Department Filter, and Add Button */}
          <div className="bg-white rounded-2xl p-4 sm:p-5 shadow-sm ring-1 ring-slate-200/80 flex flex-col md:flex-row gap-4 items-stretch md:items-center justify-between">
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                placeholder="Search faculty by name, email, specialization, designation..."
                className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#85060A] focus:bg-white transition-all"
              />
            </div>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              <select
                value={departmentFilter}
                onChange={e => setDepartmentFilter(e.target.value)}
                className="px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium text-slate-700 focus:outline-none focus:ring-2 focus:ring-[#85060A] cursor-pointer"
              >
                {departments.map(d => (
                  <option key={d} value={d}>
                    {d === "All" ? "All Departments (All Records)" : d}
                  </option>
                ))}
              </select>

              <button
                type="button"
                onClick={handleOpenAddFaculty}
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-[#85060A] hover:bg-[#6E0307] text-white font-semibold rounded-xl text-sm shadow-md transition-all active:scale-95 cursor-pointer whitespace-nowrap"
              >
                <Plus className="w-4 h-4" />
                <span>Add Faculty Member</span>
              </button>
            </div>
          </div>

          {/* Directory Status Bar */}
          <div className="flex items-center justify-between text-xs text-slate-500 px-1">
            <span>
              Showing <strong className="text-slate-900">{filteredFaculty.length}</strong> of {facultyList.length} total faculty members
            </span>
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 font-semibold border border-emerald-200">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
              Live Sync Enabled with Main Website
            </span>
          </div>

          {/* Faculty Cards Grid */}
          {directoryLoading ? (
            <div className="p-12 text-center bg-white rounded-2xl ring-1 ring-slate-200/70">
              <div className="inline-block w-8 h-8 border-3 border-red-700 border-t-transparent rounded-full animate-spin mb-3" />
              <p className="text-sm font-semibold text-slate-600">Loading authentic faculty records...</p>
            </div>
          ) : filteredFaculty.length === 0 ? (
            <div className="p-12 text-center bg-white rounded-2xl ring-1 ring-slate-200/70">
              <Users className="w-12 h-12 text-slate-300 mx-auto mb-3" />
              <h3 className="text-base font-bold text-slate-700">No faculty members found</h3>
              <p className="text-xs text-slate-500 mt-1 max-w-sm mx-auto">
                No profiles match your active search and department filters. Try adjusting your search query or reset filters.
              </p>
              <button
                type="button"
                onClick={() => { setSearchQuery(""); setDepartmentFilter("All"); }}
                className="mt-4 px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-xs font-semibold transition-colors cursor-pointer"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredFaculty.map(fac => (
                <div
                  key={fac.id}
                  className="bg-white rounded-2xl p-6 shadow-sm ring-1 ring-slate-200/70 hover:shadow-md hover:ring-red-200 transition-all duration-200 flex flex-col justify-between group"
                >
                  <div>
                    <div className="flex items-start gap-4">
                      {/* Avatar Frame */}
                      <div className="w-16 h-20 rounded-xl bg-slate-100 flex-shrink-0 shadow-sm border border-slate-200 overflow-hidden relative flex items-center justify-center">
                        {fac.image ? (
                          <img 
                            src={fac.image.startsWith("/") ? fac.image : `/${fac.image}`} 
                            alt={fac.name} 
                            className="w-full h-full object-cover object-top"
                            onError={(e) => {
                              const imgEl = e.currentTarget;
                              imgEl.style.display = 'none';
                              const fallback = imgEl.nextElementSibling as HTMLElement;
                              if (fallback) fallback.style.display = 'flex';
                            }}
                          />
                        ) : null}
                        <div 
                          className="w-full h-full bg-gradient-to-br from-[#85060A] to-[#500305] text-white flex items-center justify-center font-bold text-xl select-none"
                          style={{ display: fac.image ? 'none' : 'flex' }}
                        >
                          {fac.name ? fac.name.replace(/^(Dr.|Mr.|Mrs.|Ms.)s*/i, '').charAt(0) : "F"}
                        </div>
                      </div>

                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 flex-wrap">
                          <h4 className="font-bold text-slate-900 text-base leading-snug group-hover:text-red-700 transition-colors">
                            {fac.name}
                          </h4>
                          {fac.isHod && (
                            <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-amber-100 text-amber-800 uppercase tracking-wider">
                              HoD
                            </span>
                          )}
                        </div>
                        <p className="text-xs text-red-700 font-semibold truncate mt-0.5">
                          {fac.designation}
                        </p>
                        <span className="inline-block mt-1 text-[11px] px-2 py-0.5 bg-slate-100 text-slate-600 rounded-md font-medium">
                          {fac.qualification || "Faculty"}
                        </span>
                      </div>
                    </div>

                    <div className="mt-4 pt-4 border-t border-slate-100 text-xs space-y-2 text-slate-600">
                      <div className="flex items-center gap-2">
                        <Building className="w-3.5 h-3.5 text-slate-400 flex-shrink-0" />
                        <span className="truncate font-medium text-slate-700">{fac.department}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Mail className="w-3.5 h-3.5 text-slate-400 flex-shrink-0" />
                        <a href={`mailto:${fac.email}`} className="truncate text-blue-600 hover:underline">
                          {fac.email}
                        </a>
                      </div>
                      {fac.phone && (
                        <div className="flex items-center gap-2">
                          <Phone className="w-3.5 h-3.5 text-slate-400 flex-shrink-0" />
                          <span>{fac.phone}</span>
                        </div>
                      )}
                      {fac.cabin && (
                        <div className="flex items-center gap-2">
                          <MapPin className="w-3.5 h-3.5 text-slate-400 flex-shrink-0" />
                          <span className="truncate">{fac.cabin}</span>
                        </div>
                      )}
                      {fac.publicationsCount !== undefined && fac.publicationsCount > 0 && (
                        <div className="flex items-center gap-2 text-slate-500">
                          <BookOpen className="w-3.5 h-3.5 text-slate-400 flex-shrink-0" />
                          <span>{fac.publicationsCount} Publications / Research Papers</span>
                        </div>
                      )}
                    </div>

                    {fac.specialization && (
                      <p className="mt-3 text-xs text-slate-500 bg-slate-50 p-2.5 rounded-lg line-clamp-2">
                        <span className="font-semibold text-slate-700">Specialization: </span>
                        {fac.specialization}
                      </p>
                    )}
                  </div>

                  {/* Card Action Buttons */}
                  <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between text-xs">
                    <span className="text-[11px] text-slate-400 font-mono">
                      ID: {fac.id}
                    </span>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => handleOpenEditFaculty(fac)}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-slate-100 hover:bg-red-50 hover:text-red-700 text-slate-700 font-semibold rounded-lg transition-colors cursor-pointer"
                      >
                        <Edit3 className="w-3.5 h-3.5" />
                        <span>Edit Details</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => handleDeleteFaculty(fac.id, fac.name)}
                        className="p-1.5 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors cursor-pointer"
                        title="Delete Profile"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* ========================================================================= */}
      {/* VIEW 3: MY ACCOUNT PROFILE TAB */}
      {/* ========================================================================= */}
      {activeTab === "account" && (
        <div className="bg-white rounded-2xl shadow-sm ring-1 ring-slate-200/80 p-6 sm:p-8">
          <form onSubmit={handleAccountSubmit} className="space-y-8 max-w-3xl">
            {/* Header info */}
            <div>
              <h2 className="text-xl font-bold text-slate-900 tracking-tight">System Account Settings</h2>
              <p className="text-sm text-slate-500 mt-1">
                Manage your administrative login credentials and personal administrator profile.
              </p>
            </div>

            {/* Profile Fields */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                  Full Name
                </label>
                <input
                  type="text"
                  required
                  value={accountForm.name}
                  onChange={e => setAccountForm({ ...accountForm, name: e.target.value })}
                  className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#85060A] focus:bg-white transition-all"
                  placeholder="System Administrator"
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
                  Contact Phone
                </label>
                <input
                  type="text"
                  value={accountForm.phone}
                  onChange={e => setAccountForm({ ...accountForm, phone: e.target.value })}
                  className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#85060A] focus:bg-white transition-all"
                  placeholder="+91 8588-283687"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                  Office Location
                </label>
                <input
                  type="text"
                  value={accountForm.cabin}
                  onChange={e => setAccountForm({ ...accountForm, cabin: e.target.value })}
                  className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#85060A] focus:bg-white transition-all"
                  placeholder="Administrative Building, Room 204"
                />
              </div>
            </div>

            {/* Password Section */}
            <div>
              <h3 className="text-lg font-bold text-slate-900 border-b border-slate-100 pb-3 flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-red-700" />
                Security &amp; Password
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mt-5">
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                    Current Password
                  </label>
                  <input
                    type="password"
                    value={accountForm.currentPassword}
                    onChange={e => setAccountForm({ ...accountForm, currentPassword: e.target.value })}
                    className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#85060A] focus:bg-white transition-all"
                    placeholder="Enter current password"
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
                    className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#85060A] focus:bg-white transition-all"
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
                    className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#85060A] focus:bg-white transition-all"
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
                className="inline-flex items-center gap-2.5 px-6 py-3 bg-[#85060A] hover:bg-[#6E0307] text-white font-semibold rounded-xl text-sm shadow-md transition-all active:scale-95 disabled:opacity-60 cursor-pointer"
              >
                <Save className={`w-4 h-4 ${savingAccount ? "animate-spin" : ""}`} />
                <span>{savingAccount ? "Saving Changes..." : "Save Account Profile"}</span>
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
