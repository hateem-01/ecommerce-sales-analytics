export const ProductTable = ({ products }) => {
  return (
    <table className='min-w-full bg-white shadow-md'>
      <thead>
        <tr>
          <th className='py-2'>Product</th>
          <th className='py-2'>Sales</th>
        </tr>
      </thead>
      <tbody>
        {products.map((product) => (
          <tr key={product.id}>
            <td className='border-b py-2'>{product.name}</td>
            <td className='border-b py-2'>{product.sales}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};