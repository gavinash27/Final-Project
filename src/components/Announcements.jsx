import React, { useState, useEffect } from "react";

const Announcements = () => {
  // State to store announcements
  const [announcements, setAnnouncements] = useState([]);

  // Fetch announcements (simulated)
  useEffect(() => {
    // Example placeholder data — replace with API call later
    const fetchedAnnouncements = [
      {
        id: 1,
        title: "System Maintenance",
        message: "The system will be down for maintenance on Friday at 8 PM.",
        date: "2025-11-03",
      },
      {
        id: 2,
        title: "New Feature Release",
        message: "We have added a new dashboard for performance tracking.",
        date: "2025-11-01",
      },
      {
        id: 3,
        title: "Holiday Notice",
        message: "Office will remain closed on November 10 for Veterans Day.",
        date: "2025-10-30",
      },
    ];

    setAnnouncements(fetchedAnnouncements);
  }, []);

  return (
    <div>
      <h1>Announcements</h1>
      <p>Stay updated with the latest news and announcements from the admin.</p>

      {announcements.length > 0 ? (
        <ul>
          {announcements.map((item) => (
            <li key={item.id}>
              <h3>{item.title}</h3>
              <p>{item.message}</p>
              <small>Posted on: {item.date}</small>
            </li>
          ))}
        </ul>
      ) : (
        <p>No announcements available.</p>
      )}
    </div>
  );
};

export default Announcements;
