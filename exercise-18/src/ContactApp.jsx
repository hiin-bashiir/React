import { useReducer, useState } from 'react';
import { contactReducer, initialContacts } from './contactReducer';
import ContactForm from './ContactForm';
import ContactList from './ContactList';
import './ContactApp.css';

export default function ContactApp() {
  const [contacts, dispatch] = useReducer(contactReducer, initialContacts);
  const [editingId, setEditingId] = useState(null); // UI state, maaha xogta contacts-ka
  const [search, setSearch] = useState('');

  const editingContact = contacts.find((c) => c.id === editingId) ?? null;

  // ---- Event handlers ----
  function handleSubmit(formData) {
    if (editingContact) {
      dispatch({ type: 'edit', payload: { id: editingContact.id, ...formData } });
      setEditingId(null);
    } else {
      dispatch({ type: 'add', payload: { id: Date.now(), ...formData } });
    }
  }

  function handleEdit(id) {
    setEditingId(id);
  }

  function handleCancelEdit() {
    setEditingId(null);
  }

  function handleDelete(id) {
    dispatch({ type: 'delete', payload: { id } });
    if (id === editingId) setEditingId(null); // haddii la tirtiro kan la edit-garaynayo
  }

  function handleToggleFavorite(id) {
    dispatch({ type: 'toggleFavorite', payload: { id } });
  }

  // ---- Search (optional enhancement) ----
  // Filtered list-ka lama kaydiyo state-ka; waxaa la xisaabiyaa render kasta.
  const query = search.trim().toLowerCase();
  const visibleContacts = query
    ? contacts.filter((c) => c.name.toLowerCase().includes(query))
    : contacts;

  return (
    <div className="contact-app">
      <h1>Contact Manager</h1>

      <ContactForm
        key={editingContact ? editingContact.id : 'new'}
        editingContact={editingContact}
        onSubmit={handleSubmit}
        onCancel={handleCancelEdit}
      />

      <input
        className="search"
        type="search"
        placeholder="Search by name..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <ContactList
        contacts={visibleContacts}
        onEdit={handleEdit}
        onDelete={handleDelete}
        onToggleFavorite={handleToggleFavorite}
      />
    </div>
  );
}