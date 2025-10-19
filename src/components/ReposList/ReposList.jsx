import axios from "axios";
import { useEffect, useState } from "react";
import css from "./ReposList.module.css";

const ReposList = ({ repos }) => {
  const [status, setStatus] = useState(false);
  const [lists, setList] = useState([]);
  useEffect(() => {
    const fetchRepos = async () => {
      try {
        const response = await axios.get(repos[0].repos_url);
        setList(response.data);
        console.log(response.data);
      } catch (error) {
        console.log(error);
      }
    };

    fetchRepos();
  }, [repos]);

  let newLists;

  if (status === true) {
    newLists = lists;
  } else {
    newLists = lists.slice(0, 4);
  }

  const handleClick = () => {
    setStatus(true);
  };

  return (
    <div className={css.container}>
      <div className={css.info}>
        <img className={css.avatar} src={repos[0].avatar_url} alt="" />
        <ul className={css.userInfo}>
          <li>Followers | {repos[0].followers}</li>
          <li>Following | {repos[0].following}</li>
          <li>Location | {repos[0].location}</li>
        </ul>
      </div>

      <p className={css.name}>{repos[0].name}</p>
      <a className={css.link} href={repos[0].html_url} target="_blank">
        Github
      </a>
      <div className={css.list}>
        {newLists.map((list) => (
          <div key={list.id}>
            <p className={css.newName}>{list.name}</p>
            <p className={css.description}>{list.description}</p>
            <ul>
              {list.license && (
                <li>
                  <img
                    className={css.svg}
                    src="../../../Chield_alt.svg"
                    alt=""
                  />
                  MIT
                </li>
              )}

              <li>
                <img className={css.svg} src="../../../Nesting.svg" alt="" />
                {list.forks_count}
              </li>
              <li>
                <img className={css.svg} src="../../../Star.svg" alt="" />
                {list.stargazers_count}
              </li>
            </ul>
          </div>
        ))}
      </div>
      {!status && (
        <p onClick={handleClick} className={css.all}>
          View all repositories
        </p>
      )}
    </div>
  );
};

export default ReposList;
