import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useContacts } from '../context/ContactContext';

const HomePage: React.FC = () => {
  const navigate = useNavigate();
  const { contacts, deleteContact, addContact } = useContacts();

  const handleAddClick = () => navigate('/add');

  const handleEditClick = (index: number) => {
    const contact = contacts[index];
    navigate('/add', { state: { contact, index } });
  };

  // 🔽 Fetch dummy users only if contacts are empty
  useEffect(() => {
    if (contacts.length === 0) {
      fetch('https://dummyjson.com/users')
        .then((res) => res.json())
        .then((data) => {
          data.users.forEach((user: any) => {
            const newContact = {
              firstName: user.firstName,
              lastName: user.lastName,
              phone: user.phone,
              email: user.email,
            };
            addContact(newContact);
          });
        })
        .catch((err) => console.error('Failed to fetch users:', err));
    }
  }, [contacts, addContact]);

  return (
    <div className="container mt-5">
      <div className="d-flex align-items-center mb-3">
        <h2 className="me-auto">Home Page</h2>
        <button className="btn btn-primary" onClick={handleAddClick}>
          Add
        </button>
      </div>

      {contacts.length === 0 ? (
        <p>Loading contacts...</p>
      ) : (
        <table className="table table-bordered">
          <thead>
            <tr>
              <th>#</th>
              <th>First Name</th>
              <th>Last Name</th>
              <th>Phone</th>
              <th>Email</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {contacts.map((contact, index) => (
              <tr key={index}>
                <td>{index + 1}</td>
                <td>{contact.firstName}</td>
                <td>{contact.lastName}</td>
                <td>{contact.phone}</td>
                <td>{contact.email}</td>
                <td>
                  <button
                    className="btn btn-warning btn-sm me-2"
                    onClick={() => handleEditClick(index)}
                  >
                    Edit
                  </button>
                  <button
                    className="btn btn-danger btn-sm"
                    onClick={() => deleteContact(index)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default HomePage;
