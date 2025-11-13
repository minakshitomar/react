import React from "react";
import { Link } from "react-router-dom";

function Home() {
  return (
    <div className="d-flex justify-content-around mt-5">
      <Link to="/playing">Playing</Link>
      <Link to="/singing">Singing</Link>
      <Link to="/watching-movie">Watching Movie</Link>
    </div>
  );
}

export default Home;
