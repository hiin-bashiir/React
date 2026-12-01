import ContactItem from './ContactItem';

export default function ContactList({ contacts, onEdit, onDelete, onToggleFavorite }) {
  if (contacts.length === 0) {
    return <p className="empty">No contacts found.</p>;
  }

  return (
    <ul className="contact-list">
      {contacts.map((contact) => (
        // key-gu waa id-ga contact-ka (ha isticmaalin index-ka)
        <ContactItem
          key={contact.id}
          contact={contact}
          onEdit={onEdit}
          onDelete={onDelete}
          onToggleFavorite={onToggleFavorite}
        />
      ))}
    </ul>
  );
}