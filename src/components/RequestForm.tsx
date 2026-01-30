'use client';

import { useState } from 'react';

export default function RequestForm() {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    jobTitle: '',
    companyName: '',
    email: '',
    country: '',
    phone: '',
    website: '',
    processingVolume: '',
    hearAbout: '',
    description: '',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log(formData);
  };

  return (
    <div className="w-full max-w-157 mx-auto -mt-20 relative z-10 bg-white rounded-lg p-8 shadow-lg">
      <form onSubmit={handleSubmit} className="flex flex-col gap-5">
        {/* Name Row */}
        <div className="flex gap-6">
          <input
            type="text"
            name="firstName"
            placeholder="First Name"
            value={formData.firstName}
            onChange={handleChange}
            className="flex-1 h-12 px-4 border border-[#280689] rounded text-sm focus:outline-none focus:ring-2 focus:ring-[#280689]"
          />
          <input
            type="text"
            name="lastName"
            placeholder="Last Name"
            value={formData.lastName}
            onChange={handleChange}
            className="flex-1 h-12 px-4 border border-[#280689] rounded text-sm focus:outline-none focus:ring-2 focus:ring-[#280689]"
          />
        </div>

        <input
          type="text"
          name="jobTitle"
          placeholder="Job Title"
          value={formData.jobTitle}
          onChange={handleChange}
          className="h-12 px-4 border border-[#EAECF0] rounded text-sm focus:outline-none focus:ring-2 focus:ring-[#280689]"
        />

        <input
          type="text"
          name="companyName"
          placeholder="Company Name"
          value={formData.companyName}
          onChange={handleChange}
          className="h-12 px-4 border border-[#EAECF0] rounded text-sm focus:outline-none focus:ring-2 focus:ring-[#280689]"
        />

        <input
          type="email"
          name="email"
          placeholder="Email Address"
          value={formData.email}
          onChange={handleChange}
          className="h-12 px-4 border border-[#EAECF0] rounded text-sm focus:outline-none focus:ring-2 focus:ring-[#280689]"
        />

        <select
          name="country"
          value={formData.country}
          onChange={handleChange}
          className="h-12 px-4 border border-[#EAECF0] rounded text-sm text-[#BBB] focus:outline-none focus:ring-2 focus:ring-[#280689]"
        >
          <option value="">Country</option>
          <option value="NG">Nigeria</option>
          <option value="US">United States</option>
          <option value="UK">United Kingdom</option>
          <option value="GH">Ghana</option>
        </select>

        <div className="flex items-center h-12 px-4 border border-[#EAECF0] rounded">
          <span className="mr-2">🇳🇬</span>
          <input
            type="tel"
            name="phone"
            placeholder="Enter Phone Number"
            value={formData.phone}
            onChange={handleChange}
            className="flex-1 text-sm focus:outline-none"
          />
        </div>

        <input
          type="url"
          name="website"
          placeholder="Company Website"
          value={formData.website}
          onChange={handleChange}
          className="h-12 px-4 border border-[#EAECF0] rounded text-sm focus:outline-none focus:ring-2 focus:ring-[#280689]"
        />

        <input
          type="text"
          name="processingVolume"
          placeholder="Current Monthly Processing Volume (USD)"
          value={formData.processingVolume}
          onChange={handleChange}
          className="h-12 px-4 border border-[#EAECF0] rounded text-sm focus:outline-none focus:ring-2 focus:ring-[#280689]"
        />

        <select
          name="hearAbout"
          value={formData.hearAbout}
          onChange={handleChange}
          className="h-12 px-4 border border-[#EAECF0] rounded text-sm text-[#BBB] focus:outline-none focus:ring-2 focus:ring-[#280689]"
        >
          <option value="">How did you hear about Enif</option>
          <option value="google">Google</option>
          <option value="social">Social Media</option>
          <option value="referral">Referral</option>
          <option value="other">Other</option>
        </select>

        <textarea
          name="description"
          placeholder="Description"
          value={formData.description}
          onChange={handleChange}
          rows={5}
          className="px-4 py-3 border border-[#EAECF0] rounded text-sm resize-none focus:outline-none focus:ring-2 focus:ring-[#280689]"
        />

        <button
          type="submit"
          className="h-12 bg-[#04FFFF] text-[#1B0655] rounded-full font-medium hover:bg-[#04FFFF]/90 transition"
        >
          Request Demo
        </button>
      </form>
    </div>
  );
}
