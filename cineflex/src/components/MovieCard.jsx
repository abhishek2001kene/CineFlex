import React from 'react';

function MovieCard({ posterUrl, title, watchlist, movieObject, handleAddtoWatchList }) {
  return (
    <div className="relative w-64 h-100 ..." style={{ backgroundImage: `url(...)` }}>
      <button className="absolute top-0 left-0 m-2 ...">
        <span onClick={() => handleAddtoWatchList(movieObject)} className="...">
          +
        </span>
      </button>
      <div className="mt-auto ...">
        <h4 className="...">{title}</h4>
      </div>
    </div>
  );
}

export default MovieCard;