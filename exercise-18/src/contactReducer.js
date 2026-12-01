// Xogta bilowga ah (sample data)
export const initialContacts = [
  { id: 1, name: 'Ahmed Ali', email: 'ahmed@example.com', phone: '0612345678', isFavorite: true },
  { id: 2, name: 'Hodan Warsame', email: 'hodan@example.com', phone: '0618765432', isFavorite: false },
];

// Reducer-ku waa pure function: state cusub ayuu soo celiyaa, kii hore ma beddelo.
export function contactReducer(state, action) {
  switch (action.type) {
    case 'add': {
      // id-ga waxaa la sameeyaa event handler-ka, maaha halkan (reducer-ku ha ahaado pure)
      return [...state, { ...action.payload, isFavorite: false }];
    }
    case 'edit': {
      return state.map((contact) =>
        contact.id === action.payload.id ? { ...contact, ...action.payload } : contact
      );
    }
    case 'delete': {
      return state.filter((contact) => contact.id !== action.payload.id);
    }
    case 'toggleFavorite': {
      return state.map((contact) =>
        contact.id === action.payload.id
          ? { ...contact, isFavorite: !contact.isFavorite }
          : contact
      );
    }
    default:
      throw new Error(`Unknown action: ${action.type}`);
  }
}