import axios from 'axios'

const API_URL = "https://rbsdwdibdslblecfaste.supabase.co/rest/v1/notes"
const API_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InJic2R3ZGliZHNsYmxlY2Zhc3RlIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODA4NTU2ODksImV4cCI6MjA5NjQzMTY4OX0.hyQ2fe7GkI7nsn20Jq7FaFNC9f-UCA2E_zcGr4gkRxc"

const headers = {
  apikey: API_KEY,
  Authorization: `Bearer ${API_KEY}`,
  "Content-Type": "application/json",
};

export const notesAPI = {
  // GET NOTES
  async fetchNotes() {
    const response = await axios.get(API_URL, { headers });
    return response.data;
  },

  // CREATE NOTE
  async createNote(data) {
    const response = await axios.post(API_URL, data, { headers });
    return response.data;
  },

  // ❌ DELETE NOTE (INI YANG KAMU TAMBAH)
  async deleteNote(id) {
    await axios.delete(`${API_URL}?id=eq.${id}`, { headers });
  },
};

