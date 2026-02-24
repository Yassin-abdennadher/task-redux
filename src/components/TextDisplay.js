import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { updateInput, addText, removeText, clearAll } from '../reducers/textReducer';

const TextDisplay = () => {
  const inputText = useSelector((state) => state.text.inputText);
  const textList = useSelector((state) => state.text.textList);
  const dispatch = useDispatch();

  const handleSubmit = (e) => {
    e.preventDefault();
    dispatch(addText());
  };

  return (
    <div style={{ 
      textAlign: 'center', 
      marginTop: '30px',
      fontFamily: 'Arial, sans-serif',
      padding: '20px',
      maxWidth: '800px',
      margin: '0 auto'
    }}>
      <h1 style={{ color: '#2c3e50', marginBottom: '30px' }}>
        Liste de Textes Dynamique
      </h1>
      
      {/* Formulaire */}
      <form onSubmit={handleSubmit} style={{ marginBottom: '30px' }}>
        <input
          type="text"
          value={inputText}
          onChange={(e) => dispatch(updateInput(e.target.value))}
          placeholder="Écrivez quelque chose à ajouter..."
          style={{
            padding: '12px',
            fontSize: '16px',
            width: '400px',
            marginRight: '10px',
            border: '2px solid #3498db',
            borderRadius: '5px'
          }}
        />
        <button
          type="submit"
          style={{
            padding: '12px 24px',
            fontSize: '16px',
            backgroundColor: '#27ae60',
            color: 'white',
            border: 'none',
            borderRadius: '5px',
            cursor: 'pointer',
            marginRight: '10px'
          }}
        >
          Ajouter
        </button>
        <button
          type="button"
          onClick={() => dispatch(clearAll())}
          style={{
            padding: '12px 24px',
            fontSize: '16px',
            backgroundColor: '#e74c3c',
            color: 'white',
            border: 'none',
            borderRadius: '5px',
            cursor: 'pointer'
          }}
        >
          Tout Effacer
        </button>
      </form>

      {/* Compteur */}
      <div style={{ marginBottom: '20px', color: '#7f8c8d' }}>
        <p>Nombre de textes: {textList.length} | Caractères saisis: {inputText.length}</p>
      </div>

      {/* Liste des textes */}
      <div style={{
        marginTop: '20px',
        textAlign: 'left'
      }}>
        {textList.length === 0 ? (
          <div style={{
            textAlign: 'center',
            color: '#bdc3c7',
            fontStyle: 'italic',
            padding: '40px'
          }}>
            Aucun texte ajouté pour le moment...
          </div>
        ) : (
          textList.map((item, index) => (
            <div
              key={item.id}
              style={{
                padding: '15px',
                margin: '10px 0',
                backgroundColor: index % 2 === 0 ? '#ecf0f1' : '#f8f9fa',
                border: '1px solid #bdc3c7',
                borderRadius: '8px',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                animation: 'fadeIn 0.5s ease-in'
              }}
            >
              <div>
                <h3 style={{ 
                  margin: '0 0 5px 0', 
                  color: '#2c3e50',
                  fontSize: '20px'
                }}>
                  {item.content}
                </h3>
                <small style={{ color: '#7f8c8d' }}>
                  Ajouté à: {item.timestamp}
                </small>
              </div>
              <button
                onClick={() => dispatch(removeText(item.id))}
                style={{
                  padding: '8px 16px',
                  backgroundColor: '#e74c3c',
                  color: 'white',
                  border: 'none',
                  borderRadius: '5px',
                  cursor: 'pointer',
                  fontSize: '14px'
                }}
              >
                × Supprimer
              </button>
            </div>
          ))
        )}
      </div>

      {/* Style pour l'animation */}
      <style>
        {`
          @keyframes fadeIn {
            from { opacity: 0; transform: translateY(-10px); }
            to { opacity: 1; transform: translateY(0); }
          }
        `}
      </style>
    </div>
  );
};

export default TextDisplay;