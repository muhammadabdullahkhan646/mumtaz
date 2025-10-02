import React, { createContext, useContext, useState, ReactNode } from 'react';

// 1. Define contact type
export type Contact = {
  firstName: string;
  lastName: string;
  phone: string;
  email: string;
};

// 2. Define context type
type ContactContextType = {
  contacts: Contact[];
  addContact: (contact: Contact) => void;
  editContact: (index: number, updated: Contact) => void;
  deleteContact: (index: number) => void;
};

// 3. Create context
const ContactContext = createContext<ContactContextType | undefined>(undefined);

// 4. Provider
export const ContactProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [contacts, setContacts] = useState<Contact[]>([]);

  
  
  const addContact = (contact: Contact) => {
    setContacts((prev) => [...prev, contact]);
  };

  
  const editContact = (index: number, updated: Contact) => {
    setContacts(prev => prev.map((c, i) => (i === index ? updated : c)));
  };

  const deleteContact = (index: number) => {
    setContacts(prev => prev.filter((_, i) => i !== index));
  };

  return (
    <ContactContext.Provider value={{ contacts, addContact, editContact, deleteContact }}>
      {children}
    </ContactContext.Provider>
  );
};

// ✅ 5. useContacts hook — THIS IS THE MISSING PART
export const useContacts = () => {
  const context = useContext(ContactContext);
  if (!context) {
    throw new Error('useContacts must be used within a ContactProvider');
  }
  return context;
};
