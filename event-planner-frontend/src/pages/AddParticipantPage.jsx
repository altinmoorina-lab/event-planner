import React, { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";
import { t } from "../utils/i18n";
import { useLanguage } from "../utils/useLanguage";
import { useToast } from "../hooks/useToast";

function AddParticipantPage() {
  const language = useLanguage();
  const { showToast } = useToast();
  const { eventId } = useParams();
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [loading, setLoading] = useState(false);

  const handleAddParticipant = async (status) => {
    if (!name.trim()) {
      showToast(t(language, "guestNameRequired"), "error");
      return;
    }

    try {
      setLoading(true);

      await axios.post(`http://localhost:5000/api/participants/${eventId}`, {
        name: name.trim(),
        status,
      });

      showToast(t(language, "guestAdded"), "success");
      navigate(`/participants/${eventId}`);
    } catch (error) {
      showToast(error.response?.data?.message || t(language, "guestAddError"), "error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page-center">
      <div className="add-guest-shell">
        <h2 className="add-guest-title">{t(language, "seatAnotherGuest")}</h2>

        <p className="add-guest-sub">
          {t(language, "seatGuestHint")}
        </p>

        <div className="form-group">
          <label className="add-guest-label" htmlFor="guest-name">
            {t(language, "guestName")}
          </label>

          <input
            id="guest-name"
            type="text"
            placeholder={t(language, "exGuestName")}
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="add-guest-input"
          />
        </div>

        <div className="add-guest-actions">
          <button
            type="button"
            onClick={() => handleAddParticipant("Going")}
            disabled={loading}
            className="btn-seat-yes"
          >
            {loading ? t(language, "saving") : t(language, "attending")}
          </button>

          <button
            type="button"
            onClick={() => handleAddParticipant("Not Going")}
            disabled={loading}
            className="btn-seat-no"
          >
            {loading ? t(language, "saving") : t(language, "notAttending")}
          </button>
        </div>

        <button
          type="button"
          onClick={() => navigate("/dashboard")}
          className="btn-wide-muted"
        >
          {t(language, "backToBook")}
        </button>
      </div>
    </div>
  );
}

export default AddParticipantPage;
