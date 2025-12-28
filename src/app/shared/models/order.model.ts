export interface OrderItemResponse {
    beanId: number;
    beanName: string;
    quantity: number;
    unitCost: number;
    lineCost: number;
  }
  
  export interface OrderResponse {
    id: number;
    createdAt: string;      
    totalCost: number;
    currency: string;      
    items: OrderItemResponse[];
  }
  