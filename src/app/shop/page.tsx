import type { Metadata } from 'next';
import { PageBanner } from '@/components/layout/PageBanner';
import { Features } from '@/components/layout/Features';
import { ShopView } from '@/components/shop/ShopView';
export const metadata: Metadata = { title: 'Shop', description: 'Browse the Furniro furniture collection.' };
export default function ShopPage() { return <><PageBanner title="Shop" crumbs={[{label:'Home',href:'/'},{label:'Shop'}]}/><ShopView/><Features/></>; }
