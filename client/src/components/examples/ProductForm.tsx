import { ProductForm } from '../product-form';

export default function ProductFormExample() {
  const handleSubmit = (data: any) => {
    console.log('Dados do produto:', data);
    alert('Produto cadastrado com sucesso!');
  };

  return (
    <div className="p-6">
      <h2 className="text-lg font-semibold mb-4">Formulário de Produto</h2>
      <ProductForm onSubmit={handleSubmit} />
    </div>
  );
}