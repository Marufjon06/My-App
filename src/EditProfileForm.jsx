import React, { useState } from 'react';

const EditProfileForm = ({ currentProfile, onSave }) => {
  const [name, setName] = useState(currentProfile.name);
  const [age, setAge] = useState(currentProfile.age);
  const [city, setCity] = useState(currentProfile.city);

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave({ name, age: Number(age), city });
  };

  return (
    <form className="edit-form" onSubmit={handleSubmit}>
      <h4>Profilni tahrirlash</h4>
      <div className="form-field">
        <label>Ism: </label>
        <input 
          type="text" 
          className="form-input" 
          value={name} 
          onChange={(e) => setName(e.target.value)} 
        />
      </div>
      <div className="form-field">
        <label>Yosh: </label>
        <input 
          type="number" 
          className="form-input" 
          value={age} 
          onChange={(e) => setAge(e.target.value)} 
        />
      </div>
      <div className="form-field">
        <label>Shahar: </label>
        <input 
          type="text" 
          className="form-input" 
          value={city} 
          onChange={(e) => setCity(e.target.value)} 
        />
      </div>
      <button type="submit" className="custom-btn primary" style={{ width: '100%', marginTop: '5px' }}>
        Save
      </button>
    </form>
  );
}


export default EditProfileForm