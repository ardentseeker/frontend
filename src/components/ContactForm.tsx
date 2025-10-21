import { useEffect, useState } from "react";
import type { Contact } from "../types";

interface Props {
  onSubmit: (data: Contact) => void;
  contactToEdit?: Contact | null;
  onCancel: () => void;
}

export default function ContactForm({
  onSubmit,
  contactToEdit,
  onCancel,
}: Props) {
  const [form, setForm] = useState<Contact>({ name: "", email: "", phone: "" });

  useEffect(() => {
    if (contactToEdit) setForm(contactToEdit);
  }, [contactToEdit]);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement>
  ): void => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(form);
    setForm({ name: "", email: "", phone: "" });
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white shadow-md rounded-lg p-6 mb-6 w-full max-w-md"
    >
      <h2 className="text-lg font-bold mb-4">
        {contactToEdit ? "Edit Contact" : "Add Contact"}
      </h2>

      <input
        className="border p-2 mb-3 w-full rounded"
        name="name"
        placeholder="Name"
        value={form.name}
        onChange={handleChange}
        required
      />
      <input
        className="border p-2 mb-3 w-full rounded"
        name="email"
        type="email"
        placeholder="Email"
        value={form.email}
        onChange={handleChange}
        required
      />
      <input
        className="border p-2 mb-3 w-full rounded"
        name="phone"
        placeholder="Phone"
        value={form.phone}
        onChange={handleChange}
        required
      />

      <div className="flex justify-end gap-2">
        {contactToEdit && (
          <button
            type="button"
            onClick={onCancel}
            className="px-4 py-2 bg-gray-300 rounded"
          >
            Cancel
          </button>
        )}
        <button
          type="submit"
          className="px-4 py-2 bg-blue-600 text-white rounded"
        >
          {contactToEdit ? "Update" : "Add"}
        </button>
      </div>
    </form>
  );
}
 