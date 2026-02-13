
export interface Service {
  id: number;
  name: string;
  description: string;
  price: string;
  icon: string;
}

export interface Review {
  id: number;
  name: string;
  role: string;
  comment: string;
  rating: number;
  image: string;
  date: string;
  service?: string;
}

export interface VideoTestimonial {
  id: number;
  name: string;
  age: number;
  service: string;
  thumbnail: string;
  videoUrl: string;
  views: string;
}

export interface Transformation {
  id: number;
  name: string;
  age: number;
  service: string;
  description: string;
  before: string;
  after: string;
  rating: number;
}
