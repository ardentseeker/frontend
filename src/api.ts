import axios from "axios";
import type { Contact } from "./types";

const API = axios.create({
  baseURL: "https://dtzgp8hd0i.execute-api.us-west-2.amazonaws.com/prod/api/contacts/",
});

// Type-safe CRUD functions
export const getContacts = async (): Promise<Contact[]> => {
  try {
    const res = await API.get("/");
    return res.data.contacts ?? res.data ?? [];
  } catch (err: any) {
    console.error(
      "getContacts error:",
      err?.response?.status,
      err?.response?.data || err?.message || err
    );
    // return empty list on 404 so the UI doesn't crash; rethrow other errors
    if (err?.response?.status === 404) return [];
    throw err;
  }
};

export const createContact = async (data: Contact): Promise<Contact> => {
  try {
    // only send the fields the server expects (avoid id/createdAt if present)
    const payload = { name: data.name, email: data.email, phone: data.phone };
    const res = await API.post("/", payload);
    // be tolerant to different response shapes
    return res.data.contact ?? res.data;
  } catch (err: any) {
    // log useful debug info to the console
    console.error(
      "createContact error:",
      err?.response?.status,
      err?.response?.data || err?.message || err
    );
    throw err;
  }
};

export const updateContact = async (
  id: string,
  data: Contact
): Promise<Contact> => {
  try {
    const payload = { name: data.name, email: data.email, phone: data.phone };
    const res = await API.put(`/${id}`, payload);
    return res.data.contact ?? res.data.updated ?? res.data;
  } catch (err: any) {
    console.error(
      "updateContact error:",
      err?.response?.status,
      err?.response?.data || err?.message || err
    );
    throw err;
  }
};

export const deleteContact = async (id: string): Promise<void> => {
  try {
    await API.delete(`/${id}`);
  } catch (err: any) {
    console.error(
      "deleteContact error:",
      err?.response?.status,
      err?.response?.data || err?.message || err
    );
    throw err;
  }
};
