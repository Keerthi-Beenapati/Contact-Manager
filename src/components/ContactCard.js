import React from "react";

export default function ContactCard({ contact, onDelete, onEdit }) {
  return (
    <div className="card">
      
      {/* Profile Image */}
      <img
        src={
          contact.image ||
          "https://cdn-icons-png.flaticon.com/512/149/149071.png"
        }
        alt="profile"
      />

      {/* Info */}
      <div className="info">
        <h3>{contact.name}</h3>
        <p>📧 {contact.email}</p>
        <p>📞 {contact.phone}</p>
      </div>

      {/* Buttons */}
      <div className="actions">
        <button className="edit" onClick={onEdit}>✏️</button>
        <button className="delete" onClick={onDelete}>🗑️</button>
      </div>

    </div>
  );
}