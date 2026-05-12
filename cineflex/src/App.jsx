import Movies from "./components/Movies";
import WatchList from "./components/WatchList";
import MoodSelector from "./components/MoodSelector";
import NavBar from "./components/NavBar";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useState } from "react";

function App() {
  const [watchlist, setWatchList] = useState([]);

  function addToWatchList(movieObj) {
    setWatchList((prev) => {
      if (prev.some((m) => m.id === movieObj.id)) return prev;
      const next = [...prev, movieObj];
      localStorage.setItem("movies", JSON.stringify(next));
      return next;
    });
  }

  return (
    <BrowserRouter>
      <NavBar />
      <Routes>
        <Route path="/" element={
          <Movies
            watchlist={watchlist}
            handleAddToWatchList={addToWatchList}
          />
        } />
        <Route path="/watchlist" element={
          <WatchList watchList={watchlist} setWatchList={setWatchList} />
        } />
        <Route path="/mood" element={<MoodSelector />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;