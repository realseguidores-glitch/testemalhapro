import { Session, User } from '@supabase/supabase-js';

export interface Team {
  id: number;
  name: string;
  league_id: number;
  image1: string;
  image2: string;
  price: number;
  created_at: string;
  leagues: {
    name: string;
  }
}

export interface CartItem {
  team: Team;
  size: string;
  quantity: number;
}

export interface League {
  id: number;
  name: string;
  created_at: string;
}

export interface Profile {
  id: string;
  full_name: string;
  phone: string;
}

export interface Order {
  id: number;
  created_at: string;
  customer_name: string;
  total_amount: number;
  status: string;
  items: {
    name: string;
    size: string;
    quantity: number;
    price: number;
  }[];
}


export interface AuthContextType {
  session: Session | null;
  user: User | null;
  profile: Profile | null;
  loading: boolean;
  signOut: () => void;
}
