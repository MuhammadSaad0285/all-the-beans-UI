export interface Bean {
}
// bean.model.ts
export interface BeanResponse {
    id: number;
    name: string;
    colour: string;
    country: string;
    description: string;
    imageUrl: string;
    cost: number;
    currency: string;
  }
  
  export interface BeanOfTheDayResponse {
    date: string;          // ISO date string (UTC)
    bean: BeanResponse;
  }
  
  // order.model.ts
  export interface CreateOrderRequest {
    lines: Array<{ beanId: number; quantity: number }>;
  }
  
  export interface OrderResponse {
    id: number;
    createdAtUtc: string;  // ISO datetime string
    lines: Array<{
      beanId: number;
      beanName: string;
      quantity: number;
      unitPrice: number;
      currency: string;
      lineTotal: number;
    }>;
    total: number;
    currency: string;
  }
  
  export interface BeanOfTheDayResponse {
    date: string;      
    id: number;
    name: string;
    colour: string;
    country: string;
    description: string;
    imageUrl: string;  
    cost: number;      
    currency: string;  
  }
  