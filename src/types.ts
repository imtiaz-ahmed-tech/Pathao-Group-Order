export type Screen = 'MENU' | 'SETUP_GROUP' | 'INVITE' | 'CART' | 'CHECKOUT' | 'STATUS';

export interface MenuItem {
  id: string;
  name: string;
  price: number;
  description?: string;
  category: 'Most Popular' | 'Hot & Iced Drinks' | 'Refreshing Drinks';
  image: string;
}

export interface CartItem {
  menuItem: MenuItem;
  quantity: number;
}

export interface Participant {
  id: string;
  name: string;
  avatar: string;
  initials: string;
  items: {
    menuItemId: string;
    quantity: number;
  }[];
  customNote?: string;
  isHost: boolean;
  status: 'IDLE' | 'ADDING' | 'LOCKED';
}

export interface GroupOrderConfig {
  deadlineMinutes: number; // 30, 45, or 60
  inviteCode: string;
  isActive: boolean;
  joinedCount: number;
}

export interface ChatMessage {
  id: string;
  senderName: string;
  avatar: string;
  message: string;
  timestamp: string;
  isSystem: boolean;
}
