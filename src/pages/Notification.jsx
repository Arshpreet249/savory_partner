import React, { useState } from "react";

import { Bell, CheckCircle2, XCircle, Package, AlertTriangle } from "lucide-react";

const notificationsData = [
  {
    id: 1,
    type: "order",
    title: "New Order Received",
    message: "Order #ORD-101 has been placed.",
    time: "2 mins ago",
    status: "unread",
    icon: <Package className="text-blue-500" size={20} />,
  },
  {
    id: 2,
    type: "status",
    title: "Order Delivered",
    message: "Order #ORD-099 was delivered successfully.",
    time: "15 mins ago",
    status: "read",
    icon: <CheckCircle2 className="text-green-500" size={20} />,
  },
  {
    id: 3,
    type: "alert",
    title: "Payment Failed",
    message: "Payment for Order #ORD-098 was declined.",
    time: "1 hr ago",
    status: "unread",
    icon: <XCircle className="text-red-500" size={20} />,
  },
  {
    id: 4,
    type: "system",
    title: "System Update",
    message: "Server maintenance scheduled for 2:00 AM.",
    time: "3 hrs ago",
    status: "read",
    icon: <AlertTriangle className="text-yellow-500" size={20} />,
  },
];

const Notification = () => {
    const [notifications, setNotifications] = useState(notificationsData);
  const [activeTab, setActiveTab] = useState("all");

  const filteredNotifications =
    activeTab === "all"
      ? notifications
      : notifications.filter((n) => n.status === activeTab);

  const markAsRead = (id) => {
    setNotifications((prev) =>
      prev.map((n) =>
        n.id === id ? { ...n, status: "read" } : n
      )
    );
  };

  const deleteNotification = (id) => {
    setNotifications((prev) => prev.filter((n) => n.id !== id));
  };
  return (
   <div className="p-6">
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-gray-800 flex items-center gap-2">
          <Bell className="text-black" /> Notifications
        </h1>
        <div className=" bg-[#0075A2]  text-white px-4 py-2 rounded-full shadow">
          {notifications.length} Notifications
        </div>
      </div>

      {/* div */}
      <div defaultValue="all" value={activeTab} onValueChange={setActiveTab}>
        <div className="flex gap-2 mb-6 shadow p-2 rounded-xl ">
          <div value="all" className="rounded-full px-4 py-2 cursor-pointer">
            All
          </div>
          <div value="unread" className="rounded-full px-4 py-2 cursor-pointer">
            Unread
          </div>
          <div value="read" className="rounded-full px-4 py-2 cursor-pointer">
            Read
          </div>
        </div>

        {/* Notifications List */}
        <div value={activeTab}>
          <div className="space-y-4">
            <div>
              {filteredNotifications.map((n) => (
                <div
                  key={n.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.3 }}
                >
                  <div
                    className={`shadow-sm border rounded-xl ${
                      n.status === "unread" ? "bg-purple-50" : "bg-white"
                    }`}
                  >
                    <div className="p-4 flex items-center justify-between">
                      {/* Left side */}
                      <div className="flex items-center gap-3">
                        <div className="p-2 bg-gray-100 rounded-full">
                          {n.icon}
                        </div>
                        <div>
                          <h3 className="font-semibold text-gray-800">
                            {n.title}
                          </h3>
                          <p className="text-sm text-gray-600">
                            {n.message}
                          </p>
                          <p className="text-xs text-gray-400 mt-1">
                            {n.time}
                          </p>
                        </div>
                      </div>

                      {/* Right side */}
                      <div className="flex gap-2">
                        {n.status === "unread" && (
                          <div
                            size="sm"
                            className="bg-green-500 hover:bg-green-600 rounded-xl px-2"
                            onClick={() => markAsRead(n.id)}
                          >
                            Mark Read
                          </div>
                        )}
                        <div
                          size="sm"
                         
                          onClick={() => deleteNotification(n.id)}
                        >
                          Delete
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Notification