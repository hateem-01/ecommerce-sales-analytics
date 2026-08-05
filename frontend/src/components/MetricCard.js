export const MetricCard = ({ title, value }) => {
  return (
    <div className='p-5 rounded shadow-md bg-opacity-30 bg-gradient-to-r from-darkblue to-purple'>
      <h2 className='text-lg'>{title}</h2>
      <p className='text-2xl font-bold'>{value}</p>
    </div>
  );
};