export type UserRole = 'client' | 'provider' | 'admin';

export interface Category {
  id: string;
  name: string;
  icon: string; // Lucide icon name string key
  count: number;
  popular?: boolean;
}

export interface Review {
  id: string;
  clientName: string;
  clientAvatar: string;
  rating: number; // 1 to 5
  date: string;
  comment: string;
  serviceProvided: string;
  photos?: string[];
}

export interface PortfolioItem {
  id: string;
  title: string;
  description: string;
  image: string;
  category: string;
}

export interface Professional {
  id: string;
  name: string;
  avatar: string;
  title: string;
  categories: string[];
  rating: number;
  reviewCount: number;
  completedJobs: number;
  verified: boolean;
  city: string;
  neighborhood: string;
  distanceKm: number;
  lat: number;
  lng: number;
  experienceYears: number;
  hourlyRate: number;
  avgPriceRange: string;
  bio: string;
  phone: string;
  whatsapp: string;
  skills: string[];
  portfolio: PortfolioItem[];
  reviews: Review[];
  availableForEmergency: boolean;
  approvalStatus: 'approved' | 'pending' | 'rejected';
  documentsSubmitted?: boolean;
  ratingBreakdown: {
    punctuality: number;
    quality: number;
    communication: number;
    value: number;
  };
}

export interface QuoteProposal {
  id: string;
  providerId: string;
  providerName: string;
  providerAvatar: string;
  amount: number;
  estimatedDays: number;
  notes: string;
  createdAt: string;
  status: 'pending' | 'accepted' | 'rejected';
}

export interface ServiceRequest {
  id: string;
  clientId: string;
  clientName: string;
  clientAvatar: string;
  clientPhone: string;
  clientAddress: string;
  category: string;
  title: string;
  description: string;
  urgency: 'baixa' | 'media' | 'alta' | 'emergencia';
  preferredDate: string;
  budgetMin?: number;
  budgetMax?: number;
  status: 'solicitado' | 'orcamento_recebido' | 'agendado' | 'em_andamento' | 'concluido' | 'cancelado';
  createdAt: string;
  providerId?: string;
  providerName?: string;
  proposals: QuoteProposal[];
  agreedPrice?: number;
  scheduledDate?: string;
  photos?: string[];
  paymentStatus?: 'pendente' | 'pago' | 'reembolsado';
}

export interface ChatMessage {
  id: string;
  requestId?: string;
  senderId: string;
  senderName: string;
  senderRole: UserRole;
  text: string;
  timestamp: string;
  attachmentUrl?: string;
  isProposal?: boolean;
  proposalData?: QuoteProposal;
}

export interface ChatSession {
  id: string;
  requestId?: string;
  clientId: string;
  clientName: string;
  clientAvatar: string;
  providerId: string;
  providerName: string;
  providerAvatar: string;
  lastMessage: string;
  lastMessageTime: string;
  unreadCount: number;
  messages: ChatMessage[];
}

export interface Coupon {
  code: string;
  discountPercentage: number;
  maxDiscount: number;
  description: string;
  validUntil: string;
}

export interface Notification {
  id: string;
  title: string;
  message: string;
  timestamp: string;
  read: boolean;
  type: 'info' | 'quote' | 'booking' | 'payment' | 'admin';
  linkTab?: string;
}

export interface FilterState {
  searchQuery: string;
  category: string;
  minRating: number;
  maxDistance: number;
  maxPrice: number;
  verifiedOnly: boolean;
  sortBy: 'relevance' | 'rating' | 'distance' | 'priceAsc' | 'experience';
}
