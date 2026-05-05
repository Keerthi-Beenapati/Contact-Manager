import React from "react";
import ContactCard from "./ContactCard";

export default function ContactList({ contacts, onDelete, onEdit }) {
  return (
    <div className="list">
      {contacts.map((c, i) => (
        <ContactCard
          key={i}
          contact={c}
          onDelete={() => onDelete(i)}
          onEdit={() => onEdit(i)}
        />
      ))}
    </div>
  );
}