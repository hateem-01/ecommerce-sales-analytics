export const StatusBadge = ({ status }) => {
  const color = status === 'active' ? 'bg-green-500' : 'bg-red-500';
  return <span className={`inline-block px-2 py-1 text-white rounded ${color}`}>{status}</span>;
};