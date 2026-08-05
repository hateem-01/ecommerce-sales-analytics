export const SortDropdown = ({ onSort }) => {
  return (
    <select onChange={(e) => onSort(e.target.value)} className='border rounded'>
      <option value='az'>A-Z</option>
      <option value='za'>Z-A</option>
    </select>
  );
};