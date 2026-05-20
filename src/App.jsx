import React, { useState } from 'react';
 
const MovieCard = ({ movie, onDelete }) => {
  return (
    <div style={{
      background: 'var(--color-background-secondary)',
      borderRadius: 'var(--border-radius-lg)',
      overflow: 'hidden',
      border: '1px solid var(--color-border-tertiary)',
      transition: 'transform 0.2s, box-shadow 0.2s',
      cursor: 'pointer'
    }}
    onMouseEnter={(e) => {
      e.currentTarget.style.transform = 'translateY(-4px)';
      e.currentTarget.style.boxShadow = '0 8px 16px rgba(0,0,0,0.1)';
    }}
    onMouseLeave={(e) => {
      e.currentTarget.style.transform = 'translateY(0)';
      e.currentTarget.style.boxShadow = 'none';
    }}>
      <div style={{ aspectRatio: '3/4', overflow: 'hidden', background: '#f0f0f0' }}>
        <img 
          src={movie.posterURL} 
          alt={movie.titre}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover'
          }}
        />
      </div>
      <div style={{ padding: '1rem' }}>
        <h3 style={{
          fontSize: '16px',
          fontWeight: '500',
          margin: '0 0 0.5rem 0',
          color: 'var(--color-text-primary)',
          whiteSpace: 'nowrap',
          overflow: 'hidden',
          textOverflow: 'ellipsis'
        }}>
          {movie.titre}
        </h3>
        <p style={{
          fontSize: '14px',
          color: 'var(--color-text-secondary)',
          margin: '0 0 0.75rem 0',
          display: '-webkit-box',
          WebkitLineClamp: 2,
          WebkitBoxOrient: 'vertical',
          overflow: 'hidden',
          lineHeight: '1.4'
        }}>
          {movie.description}
        </p>
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center'
        }}>
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem'
          }}>
            <span style={{ color: 'var(--color-text-warning)', fontSize: '18px' }}>★</span>
            <span style={{
              fontSize: '14px',
              fontWeight: '500',
              color: 'var(--color-text-primary)'
            }}>
              {movie.note}/10
            </span>
          </div>
          <button
            onClick={() => onDelete(movie.id)}
            style={{
              background: 'transparent',
              border: 'none',
              color: 'var(--color-text-danger)',
              cursor: 'pointer',
              fontSize: '18px',
              padding: '4px'
            }}
            aria-label="Supprimer le film"
          >
            <i className="ti ti-trash"></i>
          </button>
        </div>
      </div>
    </div>
  );
};
 
const Filter = ({ titleFilter, noteFilter, onTitleChange, onNoteChange }) => {
  return (
    <div style={{
      background: 'var(--color-background-secondary)',
      borderRadius: 'var(--border-radius-lg)',
      padding: '1.5rem',
      border: '1px solid var(--color-border-tertiary)',
      marginBottom: '2rem'
    }}>
      <h2 style={{
        fontSize: '16px',
        fontWeight: '500',
        margin: '0 0 1rem 0',
        color: 'var(--color-text-primary)',
        display: 'flex',
        alignItems: 'center',
        gap: '0.5rem'
      }}>
        <i className="ti ti-filter"></i>
        Filtres
      </h2>
      <div style={{
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        gap: '1rem'
      }}>
        <div>
          <label style={{
            display: 'block',
            fontSize: '14px',
            fontWeight: '500',
            marginBottom: '0.5rem',
            color: 'var(--color-text-primary)'
          }}>
            Rechercher par titre
          </label>
          <input
            type="text"
            value={titleFilter}
            onChange={(e) => onTitleChange(e.target.value)}
            placeholder="Ex: Avatar..."
            style={{
              width: '100%',
              padding: '0.75rem',
              borderRadius: 'var(--border-radius-md)',
              border: '1px solid var(--color-border-tertiary)',
              fontSize: '14px',
              fontFamily: 'var(--font-sans)',
              backgroundColor: 'var(--color-background-primary)',
              color: 'var(--color-text-primary)',
              boxSizing: 'border-box'
            }}
          />
        </div>
        <div>
          <label style={{
            display: 'block',
            fontSize: '14px',
            fontWeight: '500',
            marginBottom: '0.5rem',
            color: 'var(--color-text-primary)'
          }}>
            Note minimum ({noteFilter}/10)
          </label>
          <input
            type="range"
            min="0"
            max="10"
            value={noteFilter}
            onChange={(e) => onNoteChange(Number(e.target.value))}
            style={{
              width: '100%',
              height: '6px',
              borderRadius: '3px',
              outline: 'none',
              WebkitAppearance: 'none',
              appearance: 'none'
            }}
          />
        </div>
      </div>
    </div>
  );
};
 
const MovieList = ({ movies, onDelete }) => {
  if (movies.length === 0) {
    return (
      <div style={{
        textAlign: 'center',
        padding: '3rem 2rem',
        color: 'var(--color-text-secondary)'
      }}>
        <p style={{ fontSize: '16px', margin: '0' }}>
          Aucun film ne correspond à vos critères.
        </p>
      </div>
    );
  }
 
  return (
    <div style={{
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fill, minmax(160px, 1fr))',
      gap: '1.5rem'
    }}>
      {movies.map((movie) => (
        <MovieCard key={movie.id} movie={movie} onDelete={onDelete} />
      ))}
    </div>
  );
};
 
const AddMovieForm = ({ onAdd }) => {
  const [formData, setFormData] = useState({
    titre: '',
    description: '',
    posterURL: '',
    note: 5
  });
 
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: name === 'note' ? Number(value) : value
    }));
  };
 
  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.titre.trim() && formData.posterURL.trim()) {
      onAdd(formData);
      setFormData({
        titre: '',
        description: '',
        posterURL: '',
        note: 5
      });
    }
  };
 
  return (
    <div style={{
      background: 'var(--color-background-secondary)',
      borderRadius: 'var(--border-radius-lg)',
      padding: '2rem',
      border: '1px solid var(--color-border-tertiary)',
      marginBottom: '2rem'
    }}>
      <h2 style={{
        fontSize: '18px',
        fontWeight: '500',
        margin: '0 0 1.5rem 0',
        color: 'var(--color-text-primary)',
        display: 'flex',
        alignItems: 'center',
        gap: '0.5rem'
      }}>
        <i className="ti ti-plus"></i>
        Ajouter un nouveau film
      </h2>
      <form onSubmit={handleSubmit} style={{ display: 'grid', gap: '1rem' }}>
        <div>
          <label style={{
            display: 'block',
            fontSize: '14px',
            fontWeight: '500',
            marginBottom: '0.5rem',
            color: 'var(--color-text-primary)'
          }}>
            Titre *
          </label>
          <input
            type="text"
            name="titre"
            value={formData.titre}
            onChange={handleChange}
            placeholder="Entrez le titre du film"
            required
            style={{
              width: '100%',
              padding: '0.75rem',
              borderRadius: 'var(--border-radius-md)',
              border: '1px solid var(--color-border-tertiary)',
              fontSize: '14px',
              fontFamily: 'var(--font-sans)',
              backgroundColor: 'var(--color-background-primary)',
              color: 'var(--color-text-primary)',
              boxSizing: 'border-box'
            }}
          />
        </div>
        <div>
          <label style={{
            display: 'block',
            fontSize: '14px',
            fontWeight: '500',
            marginBottom: '0.5rem',
            color: 'var(--color-text-primary)'
          }}>
            Description
          </label>
          <textarea
            name="description"
            value={formData.description}
            onChange={handleChange}
            placeholder="Entrez une description du film"
            rows="3"
            style={{
              width: '100%',
              padding: '0.75rem',
              borderRadius: 'var(--border-radius-md)',
              border: '1px solid var(--color-border-tertiary)',
              fontSize: '14px',
              fontFamily: 'var(--font-sans)',
              backgroundColor: 'var(--color-background-primary)',
              color: 'var(--color-text-primary)',
              boxSizing: 'border-box',
              resize: 'vertical'
            }}
          />
        </div>
        <div>
          <label style={{
            display: 'block',
            fontSize: '14px',
            fontWeight: '500',
            marginBottom: '0.5rem',
            color: 'var(--color-text-primary)'
          }}>
            URL de l'affiche *
          </label>
          <input
            type="url"
            name="posterURL"
            value={formData.posterURL}
            onChange={handleChange}
            placeholder="https://exemple.com/image.jpg"
            required
            style={{
              width: '100%',
              padding: '0.75rem',
              borderRadius: 'var(--border-radius-md)',
              border: '1px solid var(--color-border-tertiary)',
              fontSize: '14px',
              fontFamily: 'var(--font-sans)',
              backgroundColor: 'var(--color-background-primary)',
              color: 'var(--color-text-primary)',
              boxSizing: 'border-box'
            }}
          />
        </div>
        <div>
          <label style={{
            display: 'block',
            fontSize: '14px',
            fontWeight: '500',
            marginBottom: '0.5rem',
            color: 'var(--color-text-primary)'
          }}>
            Note ({formData.note}/10)
          </label>
          <input
            type="range"
            name="note"
            min="0"
            max="10"
            value={formData.note}
            onChange={handleChange}
            style={{
              width: '100%',
              height: '6px',
              borderRadius: '3px',
              outline: 'none',
              WebkitAppearance: 'none',
              appearance: 'none'
            }}
          />
        </div>
        <button
          type="submit"
          style={{
            padding: '0.75rem 1.5rem',
            backgroundColor: 'var(--color-background-info)',
            color: '#fff',
            border: 'none',
            borderRadius: 'var(--border-radius-md)',
            fontSize: '14px',
            fontWeight: '500',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '0.5rem',
            transition: 'opacity 0.2s'
          }}
          onMouseEnter={(e) => e.currentTarget.style.opacity = '0.9'}
          onMouseLeave={(e) => e.currentTarget.style.opacity = '1'}
        >
          <i className="ti ti-plus"></i>
          Ajouter le film
        </button>
      </form>
    </div>
  );
};
 
export default function MovieApp() {
  const [movies, setMovies] = useState([
    {
      id: 1,
      titre: 'Avatar',
      description: 'Un film de science-fiction épique sur la planète Pandora.',
      posterURL: 'https://images.unsplash.com/photo-1505686994434-e3cc5abf1330?w=400&h=600&fit=crop',
      note: 9
    },
    {
      id: 2,
      titre: 'Inception',
      description: 'Un thriller complexe sur les rêves et la réalité.',
      posterURL: 'https://images.unsplash.com/photo-1533613220915-609f21a5a0f7?w=400&h=600&fit=crop',
      note: 8
    },
    {
      id: 3,
      titre: 'The Matrix',
      description: 'Un classique de la science-fiction sur un monde virtuel.',
      posterURL: 'https://images.unsplash.com/photo-1489749798305-4fea3ba63d60?w=400&h=600&fit=crop',
      note: 8
    }
  ]);
 
  const [titleFilter, setTitleFilter] = useState('');
  const [noteFilter, setNoteFilter] = useState(0);
 
  const filteredMovies = movies.filter((movie) => {
    const titleMatch = movie.titre.toLowerCase().includes(titleFilter.toLowerCase());
    const noteMatch = movie.note >= noteFilter;
    return titleMatch && noteMatch;
  });
 
  const handleAddMovie = (newMovie) => {
    const movieWithId = {
      ...newMovie,
      id: Math.max(...movies.map(m => m.id), 0) + 1
    };
    setMovies([...movies, movieWithId]);
  };
 
  const handleDeleteMovie = (id) => {
    setMovies(movies.filter((movie) => movie.id !== id));
  };
 
  return (
    <div style={{
      minHeight: '100vh',
      background: 'var(--color-background-tertiary)',
      padding: '2rem 1rem'
    }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        <header style={{
          marginBottom: '3rem',
          textAlign: 'center'
        }}>
          <h1 style={{
            fontSize: '32px',
            fontWeight: '500',
            margin: '0',
            color: 'var(--color-text-primary)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '1rem'
          }}>
            <span style={{ fontSize: '36px' }}>🎬</span>
            Cinéma - Votre catalogue de films
          </h1>
        </header>
 
        <AddMovieForm onAdd={handleAddMovie} />
        <Filter 
          titleFilter={titleFilter}
          noteFilter={noteFilter}
          onTitleChange={setTitleFilter}
          onNoteChange={setNoteFilter}
        />
 
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: '1.5rem'
        }}>
          <h2 style={{
            fontSize: '18px',
            fontWeight: '500',
            margin: '0',
            color: 'var(--color-text-primary)'
          }}>
            Films disponibles ({filteredMovies.length})
          </h2>
        </div>
 
        <MovieList movies={filteredMovies} onDelete={handleDeleteMovie} />
      </div>
    </div>
  );
}