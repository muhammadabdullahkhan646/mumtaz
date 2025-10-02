import React, { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { useNavigate, useLocation } from 'react-router-dom';
import { useContacts } from '../context/ContactContext';

type FormData = {
  firstName: string;
  lastName: string;
  phone: string;
  email: string;
};

const ContactForm: React.FC = () => {
  const { register, handleSubmit, setValue, formState: { errors } } = useForm<FormData>();
  const navigate = useNavigate();
  const location = useLocation();
  const { addContact, editContact } = useContacts();

  const isEditing = location.state && location.state.contact !== undefined;
  const editIndex = location.state?.index;

  // Prefill form when editing
  useEffect(() => {
    if (isEditing) {
      const contact = location.state.contact;
      setValue('firstName', contact.firstName);
      setValue('lastName', contact.lastName);
      setValue('phone', contact.phone);
      setValue('email', contact.email);

      
    }
  }, [isEditing, location, setValue]);

  const onSubmit = (data: FormData) => {
    if (isEditing) {
      editContact(editIndex, data); // ✅ update contact
    } else {
      addContact(data);             // ✅ add new contact
    }
    navigate('/home');
  };

  const handleClose = () => {
    navigate('/home');
  };

  return (
    <div className="container mt-5" style={{ maxWidth: 500 }}>
      <h3>{isEditing ? 'Edit Contact' : 'Contact Form'}</h3>
      <form onSubmit={handleSubmit(onSubmit)}>
        {/* Same fields, no change */}
        <div className="mb-3">
          <label className="form-label">First Name:</label>
          <input
            type="text"
            className={`form-control ${errors.firstName ? 'is-invalid' : ''}`}
            {...register('firstName', { required: 'First name is required' })}
          />
          {errors.firstName && <div className="invalid-feedback">{errors.firstName.message}</div>}
        </div>

        <div className="mb-3">
          <label className="form-label">Last Name:</label>
          <input
            type="text"
            className={`form-control ${errors.lastName ? 'is-invalid' : ''}`}
            {...register('lastName', { required: 'Last name is required' })}
          />
          {errors.lastName && <div className="invalid-feedback">{errors.lastName.message}</div>}
        </div>

        <div className="mb-3">
          <label className="form-label">Phone Number:</label>
          <input
            type="tel"
            className={`form-control ${errors.phone ? 'is-invalid' : ''}`}
            {...register('phone', {
              required: 'Phone number is required',
              pattern: {
                value: /^[0-9]{12}$/,
                message: 'Please enter a valid phone number (12)',
              },
            })}
          />
          {errors.phone && <div className="invalid-feedback">{errors.phone.message}</div>}
        </div>

        <div className="mb-3">
          <label className="form-label">Email:</label>
          <input
            type="email"
            className={`form-control ${errors.email ? 'is-invalid' : ''}`}
            {...register('email', {
              required: 'Email is required',
              pattern: {
                value: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
                message: 'Please enter a valid email address',
              },
            })}
          />
          {errors.email && <div className="invalid-feedback">{errors.email.message}</div>}
        </div>

        <div className="d-flex justify-content-between">
          <button type="submit" className="btn btn-success">{isEditing ? 'Update' : 'Submit'}</button>
          <button type="button" className="btn btn-secondary" onClick={handleClose}>Close</button>
        </div>
      </form>
    </div>
  );
};

export default ContactForm;
