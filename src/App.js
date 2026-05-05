import React, { useState, useEffect } from "react";
import ContactForm from "./components/ContactForm";
import ContactList from "./components/ContactList";
import "./App.css";

function App() {
  const [contacts, setContacts] = useState([]);
  const [editIndex, setEditIndex] = useState(null);

  // ✅ Load from localStorage
  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("contacts"));
    if (saved) setContacts(saved);
  }, []);

  // ✅ Save to localStorage
  useEffect(() => {
    localStorage.setItem("contacts", JSON.stringify(contacts));
  }, [contacts]);

  const addOrUpdate = (contact) => {
    if (editIndex !== null) {
      const updated = [...contacts];
      updated[editIndex] = contact;
      setContacts(updated);
      setEditIndex(null);
    } else {
      setContacts([...contacts, contact]);
    }
  };

  const deleteContact = (index) => {
    setContacts(contacts.filter((_, i) => i !== index));
  };

  const editContact = (index) => {
    setEditIndex(index);
  };

  return (
    <div className="app">
      <h1>📇 Contact Storage System</h1>

      <ContactForm
        onSubmit={addOrUpdate}
        editData={editIndex !== null ? contacts[editIndex] : null}
      />

      <h2>📦 Stored Contacts</h2>

      <ContactList
        contacts={contacts}
        onDelete={deleteContact}
        onEdit={editContact}
      />
    </div>
  );
}

export default App;