import React, { useState } from 'react';
import StatusBadge from './StatusBadge';
import EditProfileForm from './EditProfileForm';

const INITIAL_PROFILE = {
  name: 'Ali',
  age: 18,
  city: 'Toshkent',
  job: 'Dasturchi',
  isFavorite: false,
  isOnline: true,
  likes: 0,
  avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150',
  cardBg: '#ffffff'
};

const IMAGES = [
  'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150',
  'https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?w=150',
  'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150'
];

const ProfileCard = ({ darkMode }) => {
  
  const [likes, setLikes] = useState(INITIAL_PROFILE.likes);
  const [name, setName] = useState(INITIAL_PROFILE.name);
  const [age, setAge] = useState(INITIAL_PROFILE.age);
  const [city, setCity] = useState(INITIAL_PROFILE.city);
  const job = INITIAL_PROFILE.job;

  const [inputName, setInputName] = useState('');
  const [showInfo, setShowInfo] = useState(false);
  const [isOnline, setIsOnline] = useState(INITIAL_PROFILE.isOnline);
  const [isFavorite, setIsFavorite] = useState(INITIAL_PROFILE.isFavorite);
  const [avatar, setAvatar] = useState(INITIAL_PROFILE.avatar);
  const [cardBg, setCardBg] = useState(INITIAL_PROFILE.cardBg);
  const [isEditing, setIsEditing] = useState(false);

  
  const handleLike = () => setLikes(prev => prev + 1);
  const handleDislike = () => setLikes(prev => (prev > 0 ? prev - 1 : 0));
  const handleResetLikes = () => setLikes(0);

  const toggleName = () => setName(prev => (prev === 'Ali' ? 'Vali' : 'Ali'));
  const handleAgePlus = () => setAge(prev => prev + 1);
  const handleAgeMinus = () => setAge(prev => (prev > 0 ? prev - 1 : 0));

  const handleSaveProfile = (newData) => {
    setName(newData.name);
    setAge(newData.age);
    setCity(newData.city);
    setIsEditing(false);
  };

  const handleResetProfile = () => {
    setName(INITIAL_PROFILE.name);
    setAge(INITIAL_PROFILE.age);
    setCity(INITIAL_PROFILE.city);
    setIsFavorite(INITIAL_PROFILE.isFavorite);
    setIsOnline(INITIAL_PROFILE.isOnline);
    setLikes(INITIAL_PROFILE.likes);
    setAvatar(INITIAL_PROFILE.avatar);
    setCardBg(INITIAL_PROFILE.cardBg);
    setInputName('');
    setShowInfo(false);
    setIsEditing(false);
  };

  return (
    <div 
      className={`profile-card ${darkMode ? 'dark-mode' : ''}`}
      style={{ backgroundColor: darkMode ? undefined : cardBg }}
    >

      <div>
        <img src={avatar} alt="Profile" className="avatar-img" />
        <div>
          <small>Rasmni almashtirish:</small><br />
          {IMAGES.map((imgUrl, idx) => (
            <button key={idx} onClick={() => setAvatar(imgUrl)} className="small-btn">
              Image {idx + 1}
            </button>
          ))}
        </div>
      </div>

      <StatusBadge 
        isOnline={isOnline} 
        onToggleStatus={() => setIsOnline(!isOnline)} 
      />

      <h2>Salom, {name}!</h2>
      <button onClick={toggleName} className="custom-btn">
        Ismni o‘zgartirish (Ali ↔ Vali)
      </button>

      <div style={{ margin: '15px 0' }}>
        <input 
          type="text" 
          placeholder="Ismingizni kiriting..." 
          value={inputName} 
          onChange={(e) => setInputName(e.target.value)}
          className="text-input"
        />
        {inputName && <p style={{ fontWeight: 'bold' }}>Salom, {inputName}!</p>}
      </div>

      <div style={{ margin: '10px 0' }}>
        <h3>Age: {age}</h3>
        <div>
          <button onClick={handleAgePlus} className="custom-btn">+</button>
          <button onClick={handleAgeMinus} className="custom-btn">-</button>
        </div>
        <span className={`age-status ${age >= 18 ? 'adult' : 'minor'}`}>
          {age >= 18 ? 'Adult' : 'Minor'}
        </span>
      </div>

      <div style={{ margin: '15px 0' }}>
        <button onClick={() => setIsFavorite(!isFavorite)} className="custom-btn">
          {isFavorite ? '❤️ Added to Favorites' : '🤍 Add to Favorites'}
        </button>
      </div>

      <div className="likes-section">
        <h4>Likes: {likes}</h4>
        <div>
          <button onClick={handleLike} className="custom-btn">Like</button>
          <button onClick={handleDislike} className="custom-btn">Dislike</button>
          <button onClick={handleResetLikes} className="custom-btn">Reset</button>
        </div>
      </div>

      <div style={{ margin: '15px 0' }}>
        <button onClick={() => setShowInfo(!showInfo)} className="custom-btn">
          {showInfo ? 'Hide Info' : 'Show Info'}
        </button>
        {showInfo && (
          <div className="info-box">
            <p><strong>Yosh:</strong> {age}</p>
            <p><strong>Shahar:</strong> {city}</p>
            <p><strong>Kasb:</strong> {job}</p>
          </div>
        )}
      </div>

      <div style={{ margin: '15px 0' }}>
        <small>Card rangini tanlang:</small><br />
        {['#ffffff', '#71777b', '#49526a', '#343430'].map((color, idx) => (
          <button 
            key={idx} 
            onClick={() => setCardBg(color)} 
            className="color-btn"
            style={{ backgroundColor: color }}
          />
        ))}
      </div>

      <button onClick={() => setIsEditing(!isEditing)} className="custom-btn">
        {isEditing ? 'Yopish' : 'Profilni tahrirlash (Forma)'}
      </button>

      {isEditing && (
        <EditProfileForm 
          currentProfile={{ name, age, city }} 
          onSave={handleSaveProfile} 
        />
      )}

      <div style={{ marginTop: '20px' }}>
        <button onClick={handleResetProfile} className="custom-btn danger" style={{ width: '100%' }}>
          Reset Profile (Barchasini tiklash)
        </button>
      </div>
    </div>
  );
};

export default ProfileCard