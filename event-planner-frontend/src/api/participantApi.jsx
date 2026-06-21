import axios from "axios";

const API = "http://localhost:5000/api/participants";

// Get participants for a specific event
export const getParticipantsByEvent = async (eventId) => {
  return await axios.get(`${API}/${eventId}`);
};

// Add participant (name + status)
export const addParticipant = async (eventId, participantData) => {
  return await axios.post(`${API}/${eventId}`, participantData);
};

// Delete participant
export const deleteParticipant = async (participantId) => {
  return await axios.delete(`${API}/delete/${participantId}`);
};