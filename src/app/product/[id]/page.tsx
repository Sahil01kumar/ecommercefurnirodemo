import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { ProductHero } from '@/components/product/ProductHero';
import { ProductTabs } from '@/components/product/ProductTabs';
import { ProductCard } from '@/components/product/ProductCard';
import { products } from '@/lib/data';
import { categoryLabel, getProduct, productDetails, relatedProducts } from '@/lib/catalog';
export function generateStaticParams(){return products.map(p=>({id:p.id}));}
export async function generateMetadata({params}:{params:Promise<{id:string}>}):Promise<Metadata>{const {id}=await params;const p=getProduct(id);return {title:p?.name??'Product'};}
export default async function ProductPage({params}:{params:Promise<{id:string}>}){const {id}=await params;const product=getProduct(id);if(!product)notFound();const details=productDetails(product);const related=relatedProducts(product);return <><ProductHero product={product} details={details} category={categoryLabel(product)}/><ProductTabs details={details} name={product.name}/><section className="container-page py-16"><h2 className="mb-8 text-center text-3xl font-bold">Related Products</h2><div className="grid grid-cols-2 gap-4 lg:grid-cols-4">{related.map(p=><ProductCard key={p.id} product={p}/>)}</div></section></>;}
