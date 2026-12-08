import React, { useRef, useState } from 'react';
import styles from './RegistrationForm.module.css';

const SERVICE_AREAS = ['Business documentation', 'Contract review', 'Legal consultation'];
const CONTACT_METHODS = ['Email', 'Phone discussion'];
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const INITIAL_VALUES = {
  fullName: '',
  email: '',
  serviceArea: '',
  contactMethod: '',
  consent: false,
};

// Order matters: the first invalid field in this list receives focus.
const FIELD_ORDER = ['fullName', 'email', 'serviceArea', 'contactMethod', 'consent'];

export function validate(values) {
  const errors = {};
  const name = values.fullName.trim();
  if (!name) {
    errors.fullName = 'Enter your full name.';
  } else if (name.length < 2 || name.length > 80) {
    errors.fullName = 'Full name must be between 2 and 80 characters.';
  }
  const email = values.email.trim();
  if (!email) {
    errors.email = 'Enter your email address.';
  } else if (!EMAIL_PATTERN.test(email)) {
    errors.email = 'Enter a valid email address, for example name@example.com.';
  }
  if (!values.serviceArea) errors.serviceArea = 'Select a service area.';
  if (!values.contactMethod) errors.contactMethod = 'Select a preferred contact method.';
  if (!values.consent) errors.consent = 'You must consent to this interest form.';
  return errors;
}

export default function RegistrationForm() {
  const [values, setValues] = useState(INITIAL_VALUES);
  const [errors, setErrors] = useState({});
  const [isValid, setIsValid] = useState(false);
  const fieldRefs = useRef({});

  const handleChange = (event) => {
    const { name, type, checked, value } = event.target;
    setValues((current) => ({ ...current, [name]: type === 'checkbox' ? checked : value }));
    setIsValid(false);
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const nextErrors = validate(values);
    setErrors(nextErrors);
    const firstInvalid = FIELD_ORDER.find((field) => nextErrors[field]);
    if (firstInvalid) {
      setIsValid(false);
      fieldRefs.current[firstInvalid]?.focus();
      return;
    }
    // Local confirmation only: nothing is transmitted or stored.
    setIsValid(true);
  };

  const fieldProps = (name) => ({
    id: name,
    name,
    ref: (node) => { fieldRefs.current[name] = node; },
    onChange: handleChange,
    'aria-invalid': errors[name] ? 'true' : 'false',
    'aria-describedby': errors[name] ? `${name}-error` : undefined,
    className: `${styles.control} ${errors[name] ? styles.invalid : ''}`,
  });

  const renderError = (name) => (errors[name] ? (
    <p id={`${name}-error`} className={styles.error}>{errors[name]}</p>
  ) : null);

  return (
    <section id="registration" className={styles.section} aria-labelledby="registration-title">
      <div className={styles.inner}>
        <h2 id="registration-title" className={styles.heading}>Register your interest</h2>
        <p className={styles.helper}>All fields are required.</p>
        <form className={styles.form} onSubmit={handleSubmit} noValidate>
          <div className={styles.field}>
            <label htmlFor="fullName" className={styles.label}>Full name</label>
            <input
              {...fieldProps('fullName')}
              type="text"
              autoComplete="off"
              placeholder="Enter full name"
              value={values.fullName}
              required
            />
            {renderError('fullName')}
          </div>
          <div className={styles.field}>
            <label htmlFor="email" className={styles.label}>Email address</label>
            <input
              {...fieldProps('email')}
              type="email"
              autoComplete="off"
              placeholder="Enter email address"
              value={values.email}
              required
            />
            {renderError('email')}
          </div>
          <div className={styles.field}>
            <label htmlFor="serviceArea" className={styles.label}>Service area</label>
            <select {...fieldProps('serviceArea')} value={values.serviceArea} required>
              <option value="">Select an option</option>
              {SERVICE_AREAS.map((area) => <option key={area} value={area}>{area}</option>)}
            </select>
            {renderError('serviceArea')}
          </div>
          <div className={styles.field}>
            <label htmlFor="contactMethod" className={styles.label}>Preferred contact method</label>
            <select {...fieldProps('contactMethod')} value={values.contactMethod} required>
              <option value="">Select an option</option>
              {CONTACT_METHODS.map((method) => <option key={method} value={method}>{method}</option>)}
            </select>
            {renderError('contactMethod')}
          </div>
          <div className={`${styles.field} ${styles.consent}`}>
            <label htmlFor="consent" className={styles.checkLabel}>
              <input
                id="consent"
                name="consent"
                type="checkbox"
                ref={(node) => { fieldRefs.current.consent = node; }}
                className={styles.checkbox}
                checked={values.consent}
                onChange={handleChange}
                aria-invalid={errors.consent ? 'true' : 'false'}
                aria-describedby={errors.consent ? 'consent-error' : undefined}
                required
              />
              I consent to this interest form.
            </label>
            {renderError('consent')}
          </div>
          <div className={styles.actions}>
            <button type="submit" className={styles.submit}>Submit interest</button>
          </div>
          <div className={styles.status} role="status" aria-live="polite">
            {isValid && (
              <p className={styles.success}>
                Your interest form has passed validation. No information has been sent.
              </p>
            )}
          </div>
        </form>
      </div>
    </section>
  );
}
