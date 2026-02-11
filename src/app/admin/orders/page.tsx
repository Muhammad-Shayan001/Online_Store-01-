import { getAllOrders } from "@/lib/actions";
import OrdersClient from "./OrdersClient";

export const dynamic = 'force-dynamic';

export default async function AdminOrdersPage() {
  const orders = await getAllOrders();

  return (
    <OrdersClient orders={orders as any} />
  );
}

