"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

export default function Contacts() {
  const [contacts, setContacts] = useState([]);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [showModal, setShowModal] = useState(false);

  const fetchContacts = async () => {
    const res = await fetch("/api/contacts");
    const data = await res.json();
    setContacts(data);
  };

  useEffect(() => {
    fetchContacts();
  }, []);

  const addContact = async (e) => {
    e.preventDefault();
    if (!name || !phone) return;

    await fetch("/api/contacts", {
      method: "POST",
      body: JSON.stringify({ name, phone }),
    });

    setName("");
    setPhone("");
    setShowModal(false);
    fetchContacts();
  };

  const deleteContact = async (id) => {
    const confirmDelete = window.confirm("Are you sure?");
    if (!confirmDelete) return;

    await fetch("/api/contacts", {
      method: "DELETE",
      body: JSON.stringify({ id }),
    });

    alert("Contact Deleted Successfully ✅");
    fetchContacts();
  };

  return (
    <div className="min-h-screen bg-gray-100 p-8">

      <div className="max-w-5xl mx-auto bg-white shadow-2xl rounded-xl p-8">

        <div className="flex justify-between items-center mb-6">
          <h1 className="text-3xl font-bold">📋 Contact List</h1>

          <button
            onClick={() => setShowModal(true)}
            className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-3 rounded-lg"
          >
            + Add New
          </button>
        </div>

        <table className="w-full border-collapse shadow rounded-lg overflow-hidden">

          <thead className="bg-indigo-600 text-white">
            <tr>
              <th className="p-4 text-left">#</th>
              <th className="p-4 text-left">Name</th>
              <th className="p-4 text-left">Phone</th>
              <th className="p-4 text-center">Action</th>
            </tr>
          </thead>

          <tbody>
            {contacts.length === 0 ? (
              <tr>
                <td colSpan="4" className="text-center p-6 text-gray-500">
                  No Contacts Available
                </td>
              </tr>
            ) : (
              contacts.map((contact, index) => (
                <tr key={contact.id} className="border-b hover:bg-gray-50">
                  <td className="p-4">{index + 1}</td>
                  <td className="p-4">{contact.name}</td>
                  <td className="p-4">{contact.phone}</td>
                  <td className="p-4 text-center">
                    <button
                      onClick={() => deleteContact(contact.id)}
                      className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>

        </table>

        <div className="mt-6">
          <Link href="/">
            <button className="text-indigo-600 underline">
              ← Back to Home
            </button>
          </Link>
        </div>

      </div>

      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-40 flex justify-center items-center">
          <div className="bg-white p-8 rounded-xl shadow-2xl w-96">

            <h2 className="text-2xl font-bold mb-4">
              Add New Contact
            </h2>

            <form onSubmit={addContact} className="flex flex-col gap-4">

              <input
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Enter Name"
                className="border p-3 rounded-lg"
              />

              <input
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="Enter Phone Number"
                className="border p-3 rounded-lg"
              />

              <div className="flex justify-end gap-3 mt-4">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="bg-gray-400 text-white px-4 py-2 rounded-lg"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="bg-indigo-600 text-white px-4 py-2 rounded-lg"
                >
                  Save
                </button>
              </div>

            </form>

          </div>
        </div>
      )}

    </div>
  );
}
