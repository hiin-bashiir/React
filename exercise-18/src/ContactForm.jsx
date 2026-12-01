import { useState } from 'react';

const emptyForm = { name: '', email: '', phone: '' };

// Form-kan wuxuu u shaqeeyaa labadaba: Add iyo Edit.
// ContactApp wuxuu siiyaa `key` beddelma marka contact kale la edit-gareeyo,
// sidaas darteed state-ka form-ka si toos ah ayuu dib ugu bilaabmaa (useEffect looma baahna).
export default function ContactForm({ editingContact, onSubmit, onCancel }) {
  const [form, setForm] = useState(
    editingContact
      ? { name: editingContact.name, email: editingContact.email, phone: editingContact.phone }
      : emptyForm
  );

  // Hal handler oo dhammaan inputs-ka u shaqeeya, iyadoo la isticmaalayo `name` attribute
  function handleChange(e) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    const trimmed = {
      name: form.name.trim(),
      email: form.email.trim(),
      phone: form.phone.trim(),
    };
    if (!trimmed.name || !trimmed.email || !trimmed.phone) return;

    onSubmit(trimmed);
    if (!editingContact) setForm(emptyForm); // nadiifi form-ka kadib add
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit}>
      <h2>{editingContact ? 'Edit Contact' : 'Add Contact'}</h2>

      <input
        name="name"
        placeholder="Name"
        value={form.name}
        onChange={handleChange}
        required
      />
      <input
        name="email"
        type="email"
        placeholder="Email"
        value={form.email}
        onChange={handleChange}
        required
      />
      <input
        name="phone"
        type="tel"
        placeholder="Phone"
        value={form.phone}
        onChange={handleChange}
        required
      />

      <div className="form-actions">
        <button type="submit">{editingContact ? 'Save' : 'Add'}</button>
        {editingContact && (
          <button type="button" onClick={onCancel}>
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}
