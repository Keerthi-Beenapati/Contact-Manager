import React, { useState, useEffect } from "react";

export default function ContactForm({ onSubmit, editData }) {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    image: null,
  });

  useEffect(() => {
    if (editData) setForm(editData);
  }, [editData]);

  const handleImage = (e) => {
    const file = e.target.files[0];
    setForm({
      ...form,
      image: URL.createObjectURL(file),
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name) return alert("Name required");

    onSubmit(form);

    setForm({
      name: "",
      email: "",
      phone: "",
      image: null,
    });
  };

  return (
    <form className="form" onSubmit={handleSubmit}>
      <input
        placeholder="👤 Name"
        value={form.name}
        onChange={(e)=>setForm({...form,name:e.target.value})}
      />
      <input
        placeholder="📧 Email"
        value={form.email}
        onChange={(e)=>setForm({...form,email:e.target.value})}
      />
      <input
        placeholder="📞 Phone"
        value={form.phone}
        onChange={(e)=>setForm({...form,phone:e.target.value})}
      />

      <input type="file" onChange={handleImage} />

      <button>
        {editData ? "Update Contact" : "Add Contact"}
      </button>
    </form>
  );
}