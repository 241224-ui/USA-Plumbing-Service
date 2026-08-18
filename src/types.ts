export interface ServiceItem {
  id: string;
  title: string;
  category: 'Emergency' | 'Drains & Pipes' | 'Fixtures & Heaters' | 'Maintenance';
  shortDesc: string;
  fullDesc: string;
  iconName: string;
  features: string[];
  commonIssues: string[];
  responseTime: string;
  urgencyLevel: 'Immediate' | 'High' | 'Standard';
}

export interface ReviewItem {
  id: string;
  author: string;
  rating: number;
  date: string;
  service: string;
  comment: string;
  location: string;
  highlightTag: string;
}

export interface FaqItem {
  q: string;
  a: string;
  category: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: string;
  imageSrc: string;
  description: string;
  location: string;
}

export interface EstimateRequest {
  fullName: string;
  phoneNumber: string;
  email?: string;
  serviceType: string;
  urgency: 'Emergency (Immediate)' | 'Today / Within 24h' | 'This Week' | 'Flexible';
  propertyType: string;
  streetAddress?: string;
  description: string;
  preferredContact: 'Phone Call' | 'Text Message' | 'Email';
}
