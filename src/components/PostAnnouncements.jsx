import React, { useState } from "react";

const PostAnnouncements = () => {
  // State to hold form data
  const [announcement, setAnnouncement] = useState({
    title: "",
    content: "",
  });

  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;
    setAnnouncement((prev) => ({ ...prev, [name]: value }));
  };

  // Handle form submission
  const handleSubmit = (e) => {
    e.preventDefault();

    // Example: send data to backend (placeholder)
    console.log("Announcement posted:", announcement);

    // Reset form after submission
    setAnnouncement({ title: "", content: "" });
  };

  return (
    <div>
      <h1>Post Announcements</h1>
      <p>
        Use this form to post important announcements, updates, or news. These
        will be visible to all users.
      </p>

      <form onSubmit={handleSubmit}>
        <div>
          <label htmlFor="title">Title:</label>
          <br />
          <input
            type="text"
            id="title"
            name="title"
            value={announcement.title}
            onChange={handleChange}
            required
          />
        </div>

        <div>
          <label htmlFor="content">Content:</label>
          <br />
          <textarea
            id="content"
            name="content"
            rows="5"
            value={announcement.content}
            onChange={handleChange}
            required
          ></textarea>
        </div>

        <button type="submit">Post Announcement</button>
      </form>
    </div>
  );
};

export default PostAnnouncements;
