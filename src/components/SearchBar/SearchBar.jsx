import css from "./SearchBar.module.css"
import toast from "react-hot-toast";

const SearchBar = ({ onSearch }) => {

    const handleSubmit = (e) => {
        e.preventDefault()

        const input = e.target.elements.search.value;

        if (input.trim() === "") {
          toast.error("Please fill the field",{ duration: 2000 });
          return;
        }
        onSearch(input)


        e.target.reset()
    }

  return (
    <div className={css.section}>
      <form className={css.form} onSubmit={handleSubmit}>
        <button type="submit" className={css.btn} aria-label="Search">
          <img src="../../../Search.svg" alt="" />
        </button>
        
        <input type="text" name="search"/>
      </form>
    </div>
  );
};

export default SearchBar;
