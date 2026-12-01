"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import type { DemoOrder } from "@/lib/types";
import { demoStorage } from "@/lib/services";
import { money } from "@/lib/config";
export function StaffOrders() {
  const [orders, setOrders] = useState<DemoOrder[]>([]);
  useEffect(() => setOrders(demoStorage.readLocal<DemoOrder[]>(demoStorage.ORDERS_KEY, [])), []);
  return orders.length ? (
    <div className="table-wrap">
      <table>
        <thead>
          <tr>
            <th>Order</th>
            <th>Customer</th>
            <th>Status</th>
            <th>Payment</th>
            <th>Total</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          {orders.map((o) => (
            <tr key={o.token}>
              <td>{o.id}</td>
              <td>{o.address.name}</td>
              <td>{o.status}</td>
              <td>{o.payment}</td>
              <td>{money(o.subtotalPaise + o.shippingPaise - o.discountPaise)}</td>
              <td>
                <Link href={"/staff/orders/" + o.token}>Open</Link>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  ) : (
    <div className="empty-state">
      <h2>No demo orders yet.</h2>
      <p>Complete the storefront checkout in this browser, then return here.</p>
      <Link className="button" href="/shop">
        Open shop
      </Link>
    </div>
  );
}
