const apiUrl = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8000";

function xsrfToken(): string {
  const match = document.cookie.match(/(?:^|; )XSRF-TOKEN=([^;]*)/);
  return match ? decodeURIComponent(match[1]) : "";
}

async function ensureCsrfCookie(): Promise<void> {
  await fetch(`${apiUrl}/sanctum/csrf-cookie`, {
    credentials: "include",
  });
}

export const CART_EVENT = "betasoft-cart";

export type CartItem = {
  id: number;
  slug: string;
  chapter_name: string;
  grade_name: string | null;
  thumbnail_url: string | null;
  price: string;
};

export type Cart = {
  items: CartItem[];
  count: number;
  amount: string;
};

export type OrderLesson = {
  id: number;
  title: string;
  description: string | null;
  videos_count: number;
};

export type OrderCourse = {
  purchase_id: number;
  slug: string | null;
  chapter_name: string | null;
  description: string | null;
  grade_name: string | null;
  medium: string | null;
  thumbnail_url: string | null;
  price: string | null;
  sub_chapters_count: number;
  amount: string;
  lessons: OrderLesson[];
};

export type StudentOrder = {
  id: number;
  kind: "order" | "purchase";
  status: "pending_payment" | "awaiting_confirmation" | "completed" | "rejected";
  voucher_number: string | null;
  amount: string;
  payment_method: "bank" | "qr" | null;
  payment_slip_url: string | null;
  admin_note: string | null;
  created_at: string | null;
  continue_path: string;
  courses: OrderCourse[];
  bank?: {
    account_name: string;
    accounts: { bank: string; account_number: string }[];
  };
  slip_uploaded_at?: string | null;
};

function notifyCartChanged() {
  window.dispatchEvent(new Event(CART_EVENT));
}

async function readError(response: Response, fallback: string) {
  const body = (await response.json().catch(() => null)) as { message?: string } | null;
  throw new Error(body?.message ?? fallback);
}

export async function getCart(): Promise<Cart> {
  const response = await fetch(`${apiUrl}/api/cart`, {
    credentials: "include",
    headers: { Accept: "application/json" },
  });

  if (!response.ok) {
    return { items: [], count: 0, amount: "0.00" };
  }

  return (await response.json()) as Cart;
}

export async function addToCart(slug: string): Promise<Cart> {
  await ensureCsrfCookie();

  const response = await fetch(`${apiUrl}/api/cart`, {
    method: "POST",
    credentials: "include",
    headers: {
      Accept: "application/json",
      "Content-Type": "application/json",
      "X-XSRF-TOKEN": xsrfToken(),
    },
    body: JSON.stringify({ slug }),
  });

  const body = (await response.json()) as { message?: string; cart?: Cart };
  if (!response.ok || !body.cart) {
    throw new Error(body.message ?? "Could not add this course to the cart.");
  }

  notifyCartChanged();
  return body.cart;
}

export async function removeFromCart(slug: string): Promise<Cart> {
  await ensureCsrfCookie();

  const response = await fetch(`${apiUrl}/api/cart/${encodeURIComponent(slug)}`, {
    method: "DELETE",
    credentials: "include",
    headers: {
      Accept: "application/json",
      "X-XSRF-TOKEN": xsrfToken(),
    },
  });

  const body = (await response.json()) as { message?: string; cart?: Cart };
  if (!response.ok || !body.cart) {
    throw new Error(body.message ?? "Could not remove this course.");
  }

  notifyCartChanged();
  return body.cart;
}

export async function checkoutCart(paymentMethod: "bank" | "qr"): Promise<StudentOrder> {
  await ensureCsrfCookie();

  const response = await fetch(`${apiUrl}/api/cart/checkout`, {
    method: "POST",
    credentials: "include",
    headers: {
      Accept: "application/json",
      "Content-Type": "application/json",
      "X-XSRF-TOKEN": xsrfToken(),
    },
    body: JSON.stringify({ payment_method: paymentMethod }),
  });

  const body = (await response.json()) as { message?: string; order?: StudentOrder };
  if (!response.ok || !body.order) {
    throw new Error(body.message ?? "Could not check out.");
  }

  notifyCartChanged();
  return body.order;
}

export async function listMyOrders(): Promise<StudentOrder[]> {
  const response = await fetch(`${apiUrl}/api/my-orders`, {
    credentials: "include",
    headers: { Accept: "application/json" },
  });

  if (!response.ok) {
    await readError(response, "Could not load your orders.");
  }

  return (await response.json()) as StudentOrder[];
}

export async function getOrder(id: number): Promise<StudentOrder> {
  const response = await fetch(`${apiUrl}/api/orders/${id}`, {
    credentials: "include",
    headers: { Accept: "application/json" },
  });

  if (!response.ok) {
    await readError(response, "Could not load this order.");
  }

  return (await response.json()) as StudentOrder;
}

export async function getPurchaseOrder(id: number): Promise<StudentOrder> {
  const response = await fetch(`${apiUrl}/api/purchases/${id}`, {
    credentials: "include",
    headers: { Accept: "application/json" },
  });

  if (!response.ok) {
    await readError(response, "Could not load this order.");
  }

  return (await response.json()) as StudentOrder;
}

export async function updateOrderMethod(id: number, paymentMethod: "bank" | "qr"): Promise<StudentOrder> {
  await ensureCsrfCookie();

  const response = await fetch(`${apiUrl}/api/orders/${id}/payment-method`, {
    method: "POST",
    credentials: "include",
    headers: {
      Accept: "application/json",
      "Content-Type": "application/json",
      "X-XSRF-TOKEN": xsrfToken(),
    },
    body: JSON.stringify({ payment_method: paymentMethod }),
  });

  const body = (await response.json()) as { message?: string; order?: StudentOrder };
  if (!response.ok || !body.order) {
    throw new Error(body.message ?? "Could not update the payment method.");
  }

  return body.order;
}

export async function uploadOrderSlip(id: number, file: File): Promise<StudentOrder> {
  await ensureCsrfCookie();

  const body = new FormData();
  body.append("payment_slip", file);

  const response = await fetch(`${apiUrl}/api/orders/${id}/payment-slip`, {
    method: "POST",
    credentials: "include",
    headers: {
      Accept: "application/json",
      "X-XSRF-TOKEN": xsrfToken(),
    },
    body,
  });

  const payload = (await response.json()) as { message?: string; order?: StudentOrder };
  if (!response.ok || !payload.order) {
    throw new Error(payload.message ?? "Could not upload the receipt.");
  }

  return payload.order;
}
