export interface OrderItemResponse {
    beanId: number;
    beanName: string;
    quantity: number;
    unitCost: number;
    lineCost: number;
  }
  
  export interface OrderResponse {
    id: number;
    createdAt: string;      // ISO string
    totalCost: number;
    currency: string;       // "GBP"
    items: OrderItemResponse[];
  }
  