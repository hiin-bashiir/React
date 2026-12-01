export default function ContactItem({ contact, onEdit, onDelete, onToggleFavorite }) {
  const { id, name, email, phone, isFavorite } = contact;

  return (
    // Conditional rendering: class "favorite" waxaa la daraa kaliya haddii isFavorite = true
    <li className={`contact-item ${isFavorite ? 'favorite' : ''}`}>
      <div className="contact-info">
        <strong>
          {isFavorite && <span aria-label="favorite">★ </span>}
          {name}
        </strong>
        <span>{email}</span>
        <span>{phone}</span>
      </div>

      <div className="contact-actions">
        <button onClick={() => onToggleFavorite(id)}>
          {isFavorite ? 'Unfavorite' : 'Favorite'}
        </button>
        <button onClick={() => onEdit(id)}>Edit</button>
        <button className="danger" onClick={() => onDelete(id)}>
          Delete
        </button>
      </div>
    </li>
  );
}