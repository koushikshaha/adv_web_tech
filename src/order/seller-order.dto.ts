import { OrderStatus } from './order.entity';

// A simplified view of the order for a seller's list
export class SellerOrderListItemDto {
  id: number;
  orderNumber: string;
  totalAmount: number;
  status: OrderStatus;
  buyerName: string; // Or buyerId if you want to keep it anonymous initially
  createdAt: Date;
  // You might want the number of THEIR items in the order
  sellerItemsCount: number;
}

// A detailed view of the order, but ONLY including the items that belong to this seller
export class SellerOrderDetailDto {
  id: number;
  orderNumber: string;
  totalAmount: number; // Full order amount
  status: OrderStatus;
  shippingAddress: string;
  createdAt: Date;
  // ONLY the items that are the seller's products
  orderItems: SellerOrderItemDto[];
}

export class SellerOrderItemDto {
  id: number;
  productTitle: string;
  quantity: number;
  unitPrice: number;
  totalPrice: number; // quantity * unitPrice
  status: OrderStatus; // Maybe you want per-item status later
}