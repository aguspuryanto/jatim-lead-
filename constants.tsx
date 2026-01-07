
import { Company, PricingPlan, Sector } from './types';

export const SECTORS: Sector[] = [
  'Manufaktur', 'Kontraktor', 'Distributor', 'Retail', 'Jasa', 'Agrikultur', 'Logistik', 'Teknologi'
];

export const EAST_JAVA_CITIES = [
  'Surabaya', 'Sidoarjo', 'Gresik', 'Malang', 'Batu', 'Pasuruan', 'Mojokerto', 
  'Jombang', 'Lamongan', 'Banyuwangi', 'Jember', 'Kediri', 'Madiun', 'Blitar', 
  'Probolinggo', 'Tuban', 'Bojonegoro', 'Nganjuk', 'Tulungagung'
];

export const PRICING_PLANS: PricingPlan[] = [
  {
    id: 'free',
    name: 'Free',
    priceMonthly: 0,
    priceYearly: 0,
    features: ['Akses 5 Lead per hari', 'Filter Dasar', 'Email Support'],
  },
  {
    id: 'pro',
    name: 'Pro',
    priceMonthly: 149000,
    priceYearly: 1490000,
    features: ['Akses Unlimited Lead', 'Data PIC Lengkap', 'Export to Excel', 'Filter Lanjutan (Kota, Bidang)', 'Priority Support'],
    recommended: true,
  },
  {
    id: 'enterprise',
    name: 'Enterprise',
    priceMonthly: 499000,
    priceYearly: 4990000,
    features: ['Multi-user (Hingga 5 Akun)', 'API Access', 'Update Data Mingguan', 'Account Manager Khusus', 'Custom Data Request'],
  }
];

export const MOCK_COMPANIES: Company[] = [
  {
    id: '1',
    name: 'PT Maju Jaya Manufaktur',
    fullAddress: 'Jl. Rungkut Industri III No. 45, Surabaya',
    city: 'Surabaya',
    phone: '031-843XXXX',
    email: 'contact@majujaya.com',
    sector: 'Manufaktur',
    picName: 'Bambang Hartono',
    picPhone: '0812-3456-XXXX',
    isUnlocked: false,
  },
  {
    id: '2',
    name: 'CV Sidoarjo Distribusi',
    fullAddress: 'Jl. Jenggolo No. 12, Sidoarjo',
    city: 'Sidoarjo',
    phone: '031-894XXXX',
    email: 'info@sidoarjodist.co.id',
    sector: 'Distributor',
    picName: 'Siti Aminah',
    picPhone: '0857-1122-XXXX',
    isUnlocked: false,
  },
  {
    id: '3',
    name: 'PT Malang Jasa Konstruksi',
    fullAddress: 'Jl. Ijen No. 100, Malang',
    city: 'Malang',
    phone: '0341-352XXXX',
    email: 'admin@malangkons.com',
    sector: 'Kontraktor',
    picName: 'Andi Wijaya',
    picPhone: '0813-9988-XXXX',
    isUnlocked: false,
  },
  {
    id: '4',
    name: 'Gresik Logistik Terpadu',
    fullAddress: 'Kawasan Industri Gresik, Gresik',
    city: 'Gresik',
    phone: '031-398XXXX',
    email: 'ops@gresiklog.com',
    sector: 'Logistik',
    picName: 'Rahmat Santoso',
    picPhone: '0821-4455-XXXX',
    isUnlocked: false,
  },
  {
    id: '5',
    name: 'Banyuwangi Agro Mandiri',
    fullAddress: 'Jl. Ahmad Yani No. 88, Banyuwangi',
    city: 'Banyuwangi',
    phone: '0333-412XXXX',
    email: 'hello@banyuwangiagro.id',
    sector: 'Agrikultur',
    picName: 'Dewi Lestari',
    picPhone: '0811-7788-XXXX',
    isUnlocked: false,
  },
  {
    id: '6',
    name: 'PT Kediri Retail Modern',
    fullAddress: 'Jl. Dhoho No. 25, Kediri',
    city: 'Kediri',
    phone: '0354-689XXXX',
    email: 'hrd@kediriretail.com',
    sector: 'Retail',
    picName: 'Eko Wahyudi',
    picPhone: '0822-1133-XXXX',
    isUnlocked: false,
  },
  {
    id: '7',
    name: 'Jasa IT Surabaya Solusindo',
    fullAddress: 'Gedung Spazio Lt. 2, Surabaya',
    city: 'Surabaya',
    phone: '031-998XXXX',
    email: 'sales@surabayasolusindo.id',
    sector: 'Teknologi',
    picName: 'Kevin Sanjaya',
    picPhone: '0811-3344-XXXX',
    isUnlocked: false,
  }
];
