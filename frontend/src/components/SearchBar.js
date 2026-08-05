export const SearchBar = ({ onSearch }) => {
  return (
    <input
      type='text'
      onChange={(e) => onSearch(e.target.value)}
      className='px-4 py-2 w-full rounded border'
      placeholder='Search...'
    />
  );
};