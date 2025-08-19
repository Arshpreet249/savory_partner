
import React, { useState } from 'react';
import { Mail, Store, User, MapPinHouse,Landmark,Link, ScrollText,BadgeDollarSign,  CalendarDays,Clock, Image as ImageIcon, Palette } from 'lucide-react';

export const AddStore = () => {
  const [formData, setFormData] = useState({
    name: '',
    address: '',
    email: '',
    landmark: '',
    url: '',
    owner: '',
    primaryColor: '',
    openingTime: '',
    closingTime: '',
    daysAvailable: '',
    images: [],
    gst: '',
    description: '',
    deliveryAvailable: '',
  });

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    setFormData({
      ...formData,
      [name]: files ? files : value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const imageNames = Array.from(formData.images).map((file) => file.name);
    const storeData = {
      ...formData,
      images: imageNames,
    };
    console.log('Saving store data:', storeData);
    alert('Store added successfully!');
    localStorage.setItem('store-data', JSON.stringify(storeData));
  };

  return (
    <div className="min-h-screen flex flex-col items-center px-4 pt-10 font-sans bg-gray-50">
      <div className="w-full max-w-5xl bg-white rounded-2xl shadow-xl p-8">
        <h2 className="text-xl font-semibold flex items-center gap-2 mb-2">
          🏬 Welcome! Register Your Store
        </h2>
        <p className="text-gray-500 mb-8">
          Get started by registering your store to manage details, availability, and delivery.
        </p>

        <form onSubmit={handleSubmit} className="space-y-8">
          {/* Basic Info */}
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <label className=" font-medium mb-1 flex items-center gap-2">
                <Store size={16} />
                Store Name *</label>
              <input
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Enter store name"
                required
                className="w-full px-4 py-2 rounded-md bg-transparent border border-gray-400 placeholder-gray-400 focus:outline-none focus:ring-1 focus:ring-[#003049]"
              />
            </div>
            <div>
              <label className="font-medium mb-1 flex items-center gap-2">
                <Mail size={16} /> Email *
              </label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="store@example.com"
                required
                className="w-full px-4 py-2 rounded-md bg-transparent border border-gray-400 placeholder-gray-400 focus:outline-none focus:ring-1 focus:ring-[#003049]"
              />
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <label className=" font-medium mb-1 flex items-center gap-2">
                <MapPinHouse size={16} />
                Address *</label>
              <input
                name="address"
                value={formData.address}
                onChange={handleChange}
                placeholder="123 Main Street"
                required
                className="w-full px-4 py-2 rounded-md bg-transparent border border-gray-400 placeholder-gray-400 focus:outline-none focus:ring-1 focus:ring-[#003049]"
              />
            </div>
            <div>
              <label className=" font-medium mb-1 flex items-center gap-2">
                <Landmark  size={16}/>
                Landmark *</label>
              <input
                name="landmark"
                value={formData.landmark}
                onChange={handleChange}
                placeholder="Near City Mall"
                required
                className="w-full px-4 py-2 rounded-md bg-transparent border border-gray-400 placeholder-gray-400 focus:outline-none focus:ring-1 focus:ring-[#003049]"
              />
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <label className=" font-medium mb-1 flex items-center gap-2">
                <Link size={16} />
                Website URL *</label>
              <input
                name="url"
                value={formData.url}
                onChange={handleChange}
                placeholder="https://mystore.com"
                required
                className="w-full px-4 py-2 rounded-md bg-transparent border border-gray-400 placeholder-gray-400 focus:outline-none focus:ring-1 focus:ring-[#003049]"
              />
            </div>
            <div>
              <label className=" font-medium mb-1 flex items-center gap-2">
                <User size={16} /> Owner *
              </label>
              <input
                name="owner"
                value={formData.owner}
                onChange={handleChange}
                placeholder="Owner name"
                required
                className="w-full px-4 py-2 rounded-md bg-transparent border border-gray-400 placeholder-gray-400 focus:outline-none focus:ring-1 focus:ring-[#003049]"
              />
            </div>
          </div>

          {/* Design + Availability */}
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <label className=" font-medium mb-1 flex items-center gap-2">
                <Palette size={16} /> Primary Colour *
              </label>
              <input
                name="primaryColor"
                value={formData.primaryColor}
                onChange={(e) => setFormData({ ...formData, primaryColor: e.target.value.toLowerCase() })}
                placeholder="#ffffff"
                required
                pattern="^#([A-Fa-f0-9]{6}|[A-Fa-f0-9]{3})$"
                className="w-full px-4 py-2 rounded-md bg-transparent border border-gray-400 placeholder-gray-400 focus:outline-none focus:ring-1 focus:ring-[#003049]"
              />
            </div>
            <div>
              <label className=" font-medium mb-1 flex items-center gap-2">
                <CalendarDays size={16} />
                Days Available *</label>
              <input
                name="daysAvailable"
                value={formData.daysAvailable}
                onChange={handleChange}
                placeholder="Mon-Sun"
                required
                className="w-full px-4 py-2 rounded-md bg-transparent border border-gray-400 placeholder-gray-400 focus:outline-none focus:ring-1 focus:ring-[#003049]"
              />
            </div>
          </div>

          {/* Timing */}
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <label className=" font-medium mb-1 flex items-center gap-2">
                <Clock size={16} /> Opening Time *
              </label>
              <input
                type="time"
                name="openingTime"
                value={formData.openingTime}
                onChange={handleChange}
                required
                className="w-full px-4 py-2 rounded-md bg-transparent border border-gray-400 placeholder-gray-400 focus:outline-none focus:ring-1 focus:ring-[#003049]"
              />
            </div>
            <div>
              <label className=" font-medium mb-1 flex items-center gap-2">
                <Clock size={16} />
                Closing Time *</label>
              <input
                type="time"
                name="closingTime"
                value={formData.closingTime}
                onChange={handleChange}
                required
                className="w-full px-4 py-2 rounded-md bg-transparent border border-gray-400 placeholder-gray-400 focus:outline-none focus:ring-1 focus:ring-[#003049]"
              />
            </div>
          </div>

          {/* Upload + GST */}
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <label className=" font-medium mb-1 flex items-center gap-2">
                <ImageIcon size={16} /> Upload Images *
              </label>
              <input
                name="images"
                type="file"
                accept=".jpg,.jpeg,.png"
                multiple
                required
                onChange={(e) => {
                  if (e.target.files.length > 10) {
                    alert('You can only upload up to 10 images.');
                    e.target.value = '';
                  } else {
                    handleChange(e);
                  }
                }}
                className="w-full px-4 py-2 rounded-md bg-transparent border border-gray-400 placeholder-gray-400 focus:outline-none focus:ring-1 focus:ring-[#003049]"
              />
            </div>
            <div>
              <label className=" font-medium mb-1 flex items-center gap-2">
                <BadgeDollarSign size={16} />
                GST *</label>
              <input
                name="gst"
                value={formData.gst}
                onChange={(e) => setFormData({ ...formData, gst: e.target.value.toUpperCase() })}
                placeholder="15-character GST"
                maxLength={15}
                pattern="^[0-9A-Z]{15}$"
                required
                className="w-full px-4 py-2 rounded-md bg-transparent border border-gray-400 placeholder-gray-400 focus:outline-none focus:ring-1 focus:ring-[#003049]"
              />
            </div>
          </div>

          {/* Description */}
          <div>
            <label className=" font-medium mb-1 flex items-center gap-2">
              <ScrollText size={16} />
              Description *</label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              placeholder="Brief description of your store"
              rows={3}
              required
              className="w-full px-4 py-2 rounded-md bg-transparent border border-gray-400 placeholder-gray-400 focus:outline-none focus:ring-1 focus:ring-[#003049]"
            />
          </div>

          {/* Delivery Available */}
          <div className="flex flex-col gap-2">
            <span className="font-medium">Delivery Available?</span>
            <div className="flex items-center gap-6">
              <label className="flex items-center gap-2">
                <input
                  type="radio"
                  name="deliveryAvailable"
                  value="yes"
                  checked={formData.deliveryAvailable === 'yes'}
                  onChange={handleChange}
                  required
                />
                Yes
              </label>
              <label className="flex items-center gap-2">
                <input
                  type="radio"
                  name="deliveryAvailable"
                  value="no"
                  checked={formData.deliveryAvailable === 'no'}
                  onChange={handleChange}
                  required
                />
                No
              </label>
            </div>
          </div>

          {/* Submit */}
          <div className="flex justify-center">
            <button
              type="submit"
              className="px-8 py-3  bg-[#0075A2] hover:bg-[#003049] text-white font-semibold rounded-lg transition duration-200"
            >
              Add Store
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
