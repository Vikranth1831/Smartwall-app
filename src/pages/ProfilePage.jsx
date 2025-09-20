import React, { useState, useEffect } from "react";
import { useAuth } from "../context/AuthContext";

export default function ProfilePage() {
  const { user, logout } = useAuth();

  const [profile, setProfile] = useState({
    name: user?.name || "",
    email: user?.email || "",
    mobile: user?.mobile || "",
  });
  const [profileEdit, setProfileEdit] = useState(false);

  const handleProfileChange = (e) => {
    setProfile({ ...profile, [e.target.name]: e.target.value });
  };

  const [address, setAddress] = useState({
    fullname: user?.name || "",
    street: "",
    city: "hyderabad",
    state: "Telangana",
    district: "Hyderabad",
    postal: "",
    mobile: user?.mobile || "",
  });
  const [addressEdit, setAddressEdit] = useState(true);
  const [addressSaved, setAddressSaved] = useState(false);
  const [successMsg, setSuccessMsg] = useState("");
  const [errorMsg, setErrorMsg] = useState("");

  const handleAddressChange = (e) => {
    setAddress({ ...address, [e.target.name]: e.target.value });
  };

  const validateAddress = (addr) => {
    if (
      !addr.fullname ||
      !addr.street ||
      !addr.city ||
      !addr.state ||
      !addr.district ||
      !addr.postal ||
      !addr.mobile
    ) {
      return "Please fill in all the fields.";
    }
    if (!/^\d{10}$/.test(addr.mobile)) return "Please enter a valid 10-digit mobile number.";
    if (!/^\d{6}$/.test(addr.postal)) return "Please enter a valid 6-digit postal code.";
    return "";
  };

  const handleAddAddress = (e) => {
    e.preventDefault();
    const validation = validateAddress(address);
    if (validation) {
      setErrorMsg(validation);
      setSuccessMsg("");
      setAddressSaved(false);
      return;
    }
    setErrorMsg("");
    setSuccessMsg("Address added successfully!");
    setAddressSaved(true);
    setAddressEdit(false);
  };

  const handleProfileEdit = () => setProfileEdit(true);
  const handleProfileSave = () => setProfileEdit(false);
  const handleAddressEditClick = () => {
    setAddressEdit(true);
    setAddressSaved(false);
    setSuccessMsg("");
    setErrorMsg("");
  };

  useEffect(() => {
    if (successMsg) {
      const timer = setTimeout(() => setSuccessMsg(""), 3000);
      return () => clearTimeout(timer);
    }
  }, [successMsg]);

  return (
    <>
      {successMsg && (
        <div className="fixed top-8 right-4 z-50">
          <div className="bg-white text-green-600 border border-green-400 rounded-md px-6 py-4 shadow-lg animate-slide-in-right transition-transform duration-300">
            {successMsg}
          </div>
          <style>{`
            @keyframes slide-in-right {
              from { transform: translateX(100%); opacity: 0;}
              to { transform: translateX(0); opacity: 1;}
            }
            .animate-slide-in-right {
              animation: slide-in-right 0.4s cubic-bezier(0.23, 1, 0.32, 1) both;
            }
          `}</style>
        </div>
      )}

      <div className="max-w-7xl mx-auto py-10 px-4 grid grid-cols-1 md:grid-cols-6 gap-8 bg-[#f8f9fa] min-h-screen">
        <div className="md:col-span-1 flex flex-col gap-6">
          <div className="bg-white rounded-lg shadow p-4 flex flex-col items-center">
            <span className="text-6xl text-gray-500">
              <i className="far fa-user-circle" />
            </span>
            <div className="font-semibold text-md mt-2">Hello</div>
            <div className="font-semibold text-2xl text-gray-800">{user?.name}</div>
          </div>
          <div className="bg-white rounded-lg shadow p-4 flex items-center gap-3 cursor-pointer hover:bg-gray-50 transition">
            <span className="text-xl text-gray-600">
              <i className="far fa-address-book" />
            </span>
            <span className="font-medium text-gray-800">My Orders</span>
          </div>
          <button
            onClick={logout}
            className="bg-white rounded-lg shadow p-4 text-red-600 font-medium flex items-center gap-2 hover:bg-red-50 transition"
          >
            <span>
              <i className="far fa-sign-out-alt" />
            </span>
            Log Out
          </button>
        </div>
        <div className="md:col-span-5 flex flex-col lg:flex-row gap-8">
          <div className="flex-1 bg-white rounded-lg shadow p-6 mb-6 lg:mb-0">
            <div className="flex items-center mb-5 justify-between">
              <h2 className="font-bold text-lg">Personal Information</h2>
              {!profileEdit ? (
                <button onClick={handleProfileEdit}>
                  <svg
                    width="20"
                    height="20"
                    fill="none"
                    viewBox="0 0 24 24"
                    className="text-gray-400"
                  >
                    <path
                      d="M19 7.238l-2.25-2.238M16.75 5l-8.829 8.902a2 2 0 0 0-.523.877l-0.633 2.287a1 1 0 0 0 1.246 1.246l2.287-0.633a2 2 0 0 0 .877-0.523L19 7.238z"
                      stroke="currentColor"
                      strokeWidth="1.5"
                    />
                  </svg>
                </button>
              ) : (
                <button
                  onClick={handleProfileSave}
                  className="text-indigo-700 px-2 py-1 rounded border font-semibold cursor-pointer hover:bg-indigo-50 transition"
                >
                  Save
                </button>
              )}
            </div>
            <form className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-1">Full Name</label>
                <input
                  name="name"
                  value={profile.name}
                  onChange={(e) => setProfile({ ...profile, name: e.target.value })}
                  type="text"
                  className="w-full border rounded px-3 py-2"
                  autoComplete="name"
                  disabled={!profileEdit}
                />
              </div>
              <div />
              <div className="md:col-span-2">
                <label className="block text-sm font-medium mb-1">Email</label>
                <input
                  name="email"
                  value={profile.email}
                  onChange={(e) => setProfile({ ...profile, email: e.target.value })}
                  type="email"
                  className="w-full border rounded px-3 py-2"
                  autoComplete="email"
                  disabled={!profileEdit}
                />
              </div>
              <div className="md:col-span-2">
                <label className="block text-sm font-medium mb-1">Mobile</label>
                <input
                  name="mobile"
                  value={profile.mobile}
                  onChange={(e) => setProfile({ ...profile, mobile: e.target.value })}
                  type="tel"
                  className="w-full border rounded px-3 py-2"
                  autoComplete="tel"
                  disabled={!profileEdit}
                />
              </div>
            </form>
          </div>
          <div className="flex-1 bg-white rounded-lg shadow p-6">
            <div className="flex items-center mb-5 justify-between">
              <h2 className="font-bold text-lg">Address</h2>
              {!addressEdit && (
                <button onClick={() => setAddressEdit(true)}>
                  <svg
                    width="20"
                    height="20"
                    fill="none"
                    viewBox="0 0 24 24"
                    className="text-gray-400"
                  >
                    <path
                      d="M19 7.238l-2.25-2.238M16.75 5l-8.829 8.902a2 2 0 0 0-.523.877l-0.633 2.287a1 1 0 0 0 1.246 1.246l2.287-0.633a2 2 0 0 0 .877-0.523L19 7.238z"
                      stroke="currentColor"
                      strokeWidth="1.5"
                    />
                  </svg>
                </button>
              )}
            </div>
            <form onSubmit={(e) => e.preventDefault()} className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-1">Full Name</label>
                <input
                  name="fullname"
                  value={address.fullname}
                  onChange={(e) => setAddress({ ...address, fullname: e.target.value })}
                  type="text"
                  className="w-full border rounded px-3 py-2"
                  autoComplete="name"
                  disabled={!addressEdit}
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Street Address</label>
                <input
                  name="street"
                  value={address.street}
                  onChange={(e) => setAddress({ ...address, street: e.target.value })}
                  type="text"
                  className="w-full border rounded px-3 py-2"
                  autoComplete="address-line1"
                  disabled={!addressEdit}
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">City</label>
                <input
                  name="city"
                  value={address.city}
                  onChange={(e) => setAddress({ ...address, city: e.target.value })}
                  type="text"
                  className="w-full border rounded px-3 py-2"
                  autoComplete="address-level-2"
                  disabled={!addressEdit}
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">State</label>
                <input
                  name="state"
                  value={address.state}
                  onChange={(e) => setAddress({ ...address, state: e.target.value })}
                  type="text"
                  className="w-full border rounded px-3 py-2"
                  autoComplete="address-level-1"
                  disabled={!addressEdit}
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">District</label>
                <input
                  name="district"
                  value={address.district}
                  onChange={(e) => setAddress({ ...address, district: e.target.value })}
                  type="text"
                  className="w-full border rounded px-3 py-2"
                  disabled={!addressEdit}
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Postal Code</label>
                <input
                  name="postal"
                  value={address.postal}
                  onChange={(e) => setAddress({ ...address, postal: e.target.value })}
                  type="text"
                  className="w-full border rounded px-3 py-2"
                  autoComplete="postal-code"
                  disabled={!addressEdit}
                />
              </div>
              <div className="sm:col-span-2">
                <label className="block text-sm font-medium mb-1">Mobile</label>
                <input
                  name="mobile"
                  value={address.mobile}
                  onChange={(e) => setAddress({ ...address, mobile: e.target.value })}
                  type="tel"
                  className="w-full border rounded px-3 py-2"
                  autoComplete="tel"
                  disabled={!addressEdit}
                />
              </div>
            </form>
            <div className="mt-4 flex flex-col gap-1">
              {addressEdit ? (
                <button
                  type="submit"
                  onClick={handleAddAddress}
                  className="w-full bg-indigo-900 text-white px-6 py-2 rounded shadow hover:bg-indigo-800 transition"
                >
                  Add Address
                </button>
              ) : (
                <button
                  className="w-full bg-gray-300 text-gray-600 font-medium py-2 rounded cursor-not-allowed"
                  disabled
                >
                  Address Added
                </button>
              )}
            </div>
            {errorMsg && <p className="text-red-600 mt-1">{errorMsg}</p>}
          </div>
        </div>
      </div>
    </>
  );
}
