# Halaman Cek Transaksi - VeinStore

## 📋 Overview

Halaman cek transaksi memungkinkan user untuk melacak status pesanan joki mereka dengan memasukkan ID Invoice, ID Transaksi, atau Order Number.

## 🔍 Fitur Utama

### 1. Search Functionality

- **Input Format yang Diterima:**
  - ID Invoice: `INV-xxxxxxxx`
  - ID Transaksi: `TXN-xxxxxxxx`
  - Order Number: `ORD-xxxxxxxx`
- **Case Insensitive**: Pencarian tidak case sensitive
- **Real-time Validation**: Form validation untuk input kosong

### 2. Status Tracking

- **Pending**: Menunggu pembayaran (Kuning)
- **Processing**: Sedang diproses (Biru)
- **Completed**: Selesai (Hijau)
- **Cancelled**: Dibatalkan (Merah)

### 3. Progress Monitoring

- **Progress Bar**: Visual progress 0-100%
- **Live Description**: Deskripsi real-time dari progress
- **Estimated Completion**: Perkiraan waktu selesai
- **Timeline**: Kronologi status pesanan

### 4. Detail Informasi

- **Order Details**: Game, package, harga, pembayaran
- **Customer Info**: Nama, email, User ID game
- **Transaction Info**: ID transaksi, invoice, tanggal order
- **Special Notes**: Catatan khusus dari customer

## 🧪 Testing Data

### Sample IDs untuk Testing:

```
TXN-12345678 (Processing - Blox Fruits)
INV-87654321 (Completed - Anime Last Stand)
ORD-11223344 (Pending - The Strongest Battlegrounds)
```

## 🎨 UI Features

### Design Elements:

- **Dark Gaming Theme**: Gray-900/Gray-800 gradient background
- **Orange Accent**: #FF9C01 untuk highlight dan CTA
- **Status Colors**: Color-coded status dengan background transparan
- **Responsive Layout**: Mobile-first design
- **Loading States**: Animasi loading dan states management

### Interactive Elements:

- **Quick Test Buttons**: Klik pada sample ID untuk testing cepat
- **Smooth Transitions**: Hover effects dan transitions
- **Progress Animation**: Animated progress bars
- **Action Buttons**: Context-sensitive action buttons

## 🔗 Navigation Integration

### Header Menu:

- Menu "Cek Transaksi" sudah terintegrasi di app-header
- Active state management dengan pathname detection

### Footer Link:

- Link di section "Support" footer
- Easy access dari semua halaman

### Cross-references:

- **Payment Success**: Link "Cek Status Pesanan" mengarah ke halaman ini
- **Invoice Page**: Link "Cek Status Transaksi Lama" untuk user yang sudah pernah pesan
- **Support Integration**: Link WhatsApp dan email support

## 📱 Mobile Responsiveness

- **Grid Layout**: Responsive grid untuk detail cards
- **Touch Friendly**: Button sizing yang optimal untuk mobile
- **Text Scaling**: Typography yang readable di semua device
- **Navigation**: Mobile-friendly breadcrumb dan back navigation

## 🛠 Technical Implementation

### State Management:

```typescript
const [searchId, setSearchId] = useState("");
const [transaction, setTransaction] = useState<Transaction | null>(null);
const [loading, setLoading] = useState(false);
const [notFound, setNotFound] = useState(false);
```

### Data Structure:

```typescript
interface Transaction {
  id: string;
  invoiceNumber: string;
  orderNumber: string;
  game: string;
  package: string;
  price: number;
  status: "pending" | "processing" | "completed" | "cancelled";
  paymentMethod: string;
  orderDate: string;
  completedDate?: string;
  customerInfo: {...};
  progress: {...};
  notes?: string;
}
```

## 🚀 Future Enhancements

- **Real API Integration**: Connect dengan backend untuk live data
- **Push Notifications**: Real-time updates via WebSocket
- **Export Receipt**: Download PDF invoice/receipt
- **Rating System**: Post-completion rating dan review
- **Advanced Filtering**: Filter by date range, game, status
- **Bulk Status Check**: Check multiple orders at once

## 🎯 User Journey

1. **Entry Points**: Header menu, footer link, payment success, invoice page
2. **Search**: Enter ID → loading → results/not found
3. **View Details**: Comprehensive order information display
4. **Actions**: Status-specific action buttons (pay, contact, rate)
5. **Support**: Direct access to customer support channels

Route: `/cek-transaksi`
Layout: Public Layout (dengan header & footer)
Responsive: ✅ Mobile & Desktop optimized
