import { useState } from "react";
import axios from "axios";
import { Toaster } from "react-hot-toast";
import toast from "react-hot-toast";
import Loader from "./components/Loader/Loader";
import SearchBar from "./components/SearchBar/SearchBar";
import ReposList from "./components/ReposList/ReposList";

function App() {
  const [repos, setRepos] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);

  const handleSearch = async (input) => {
    try {
      setRepos([]);
      setLoading(true);
      setError(false);
      const response = await axios.get(`https://api.github.com/users/${input}`);
      setRepos([response.data]);
    } catch {
      setError(true);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <SearchBar onSearch={handleSearch} />
      {loading && <Loader></Loader>}
      {error && toast.error("Something went wrong! Please try again.",{ duration: 2000 })}

      {repos.length > 0 && <ReposList repos={repos}></ReposList>}

      <Toaster position="top-right" reverseOrder={false} />
    </>
  );
}

export default App;
