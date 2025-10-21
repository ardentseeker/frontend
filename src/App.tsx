import { useEffect, useState } from "react";
import type { Contact } from "./types";
import {
  getContacts,
  createContact,
  updateContact,
  deleteContact,
} from "./api";
import ContactForm from "./components/ContactForm";
import ContactList from "./components/ContactList";

export default function App() {
  const [contacts, setContacts] = useState<Contact[]>([]);
  const [contactToEdit, setContactToEdit] = useState<Contact | null>(null);

  const fetchContacts = async () => {
    const data = await getContacts();
    setContacts(data);
  };

  useEffect(() => {
    fetchContacts();
  }, []);

  const handleCreateOrUpdate = async (data: Contact) => {
    if (contactToEdit?.id) {
      await updateContact(contactToEdit.id, data);
    } else {
      await createContact(data);
    }
    setContactToEdit(null);
    fetchContacts();
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm("Are you sure you want to delete this contact?")) return;
    await deleteContact(id);
    fetchContacts();
  };

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center py-8">
      <h1 className="text-3xl font-bold mb-8 text-blue-700">
        Contact List App
      </h1>
      <ContactForm
        onSubmit={handleCreateOrUpdate}
        contactToEdit={contactToEdit}
        onCancel={() => setContactToEdit(null)}
      />
      <ContactList
        contacts={contacts}
        onEdit={setContactToEdit}
        onDelete={handleDelete}
      />
    </div>
  );
}
