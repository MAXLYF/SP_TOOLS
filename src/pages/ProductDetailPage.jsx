import React from 'react';
import { useParams } from 'react-router-dom';
import UnderConstruction from '../components/UnderConstruction';
import { getCategoryById } from '../data/products';

export default function ProductDetailPage() {
  const { categorySlug } = useParams();
  const category = getCategoryById(categorySlug);

  const breadcrumbItems = [
    { label: 'Products', to: '/products' },
    ...(category ? [{ label: category.name, to: `/products/${category.slug}` }] : []),
    { label: 'Under Construction' }
  ];

  return (
    <UnderConstruction
      seoTitle="Product Details Coming Soon — CARBRIX | SP TOOLS"
      breadcrumbItems={breadcrumbItems}
      kicker="UNDER CONSTRUCTION"
      title="Product Details Coming Soon!"
      message="We are currently working on this section. Detailed product information will be available soon."
      buttonLabel="Back to Products"
      buttonTo="/products"
    />
  );
}
