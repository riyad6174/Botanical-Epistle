"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useCart } from "../components/CartContext";

export default function CheckoutPage() {
  const router = useRouter();
  const { items, totalPrice, clearCart } = useCart();
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    zipCode: "",
    country: "Bangladesh",
    cardName: "",
    cardNumber: "",
    cardExpiry: "",
    cardCVC: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (step < 3) {
      setStep(step + 1);
    } else {
      clearCart();
      router.push("/checkout/success");
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const steps = [
    { number: 1, label: "Contact Info", icon: "email" },
    { number: 2, label: "Shipping", icon: "local_shipping" },
    { number: 3, label: "Payment", icon: "credit_card" },
  ];

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center px-margin-desktop">
        <div className="text-center">
          <span className="material-symbols-outlined text-6xl text-secondary mb-4 block">shopping_bag</span>
          <h1 className="text-headline-md font-heading text-primary mb-4">Cart is Empty</h1>
          <p className="text-body-lg text-secondary mb-8">Add some plants to your cart before checking out.</p>
          <Link href="/plants" className="btn-primary px-10">CONTINUE SHOPPING</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="px-margin-desktop py-8 max-w-container-max mx-auto">
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-headline-md font-heading text-primary">Checkout</h1>
          <Link href="/plants" className="text-secondary hover:text-primary transition-colors text-sm">
            ← Continue Shopping
          </Link>
        </div>

        <div className="flex items-center justify-center gap-4 mb-12" role="navigation" aria-label="Checkout progress">
          {steps.map((s, idx) => (
            <div key={s.label} className="flex items-center">
              <div
                className={`w-10 h-10 rounded-full flex items-center justify-center text-label-sm font-medium transition-all ${
                  idx + 1 < step
                    ? "bg-primary text-on-primary"
                    : idx + 1 === step
                    ? "bg-primary text-on-primary ring-4 ring-primary/20"
                    : "bg-surface-container border border-outline-variant/50 text-secondary"
                }`}
              >
                {idx + 1 < step ? (
                  <span className="material-symbols-outlined text-sm">check</span>
                ) : (
                  <span className="material-symbols-outlined text-sm">{s.icon}</span>
                )}
              </div>
              <span className="hidden sm:block ml-2 text-label-sm font-medium">{s.label}</span>
              {idx < steps.length - 1 && (
                <div className={`w-16 h-0.5 mx-2 ${idx + 1 < step ? "bg-primary" : "bg-outline-variant/50"}`} />
              )}
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-6">
            <form onSubmit={handleSubmit}>
              {step === 1 && (
                <div className="space-y-6">
                  <h2 className="text-headline-sm font-heading text-primary">Contact Information</h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="email" className="block text-label-sm font-medium text-secondary mb-2">Email *</label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        className="w-full bg-surface-container border border-outline-variant/50 rounded-lg px-4 py-3 text-primary placeholder:text-secondary/50 focus:border-primary focus:outline-none transition-colors"
                        placeholder="your@email.com"
                      />
                    </div>
                    <div>
                      <label htmlFor="phone" className="block text-label-sm font-medium text-secondary mb-2">Phone *</label>
                      <input
                        type="tel"
                        id="phone"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        required
                        className="w-full bg-surface-container border border-outline-variant/50 rounded-lg px-4 py-3 text-primary placeholder:text-secondary/50 focus:border-primary focus:outline-none transition-colors"
                        placeholder="+880 XXXXXXXXXX"
                      />
                    </div>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="firstName" className="block text-label-sm font-medium text-secondary mb-2">First Name *</label>
                      <input
                        type="text"
                        id="firstName"
                        name="firstName"
                        value={formData.firstName}
                        onChange={handleChange}
                        required
                        className="w-full bg-surface-container border border-outline-variant/50 rounded-lg px-4 py-3 text-primary placeholder:text-secondary/50 focus:border-primary focus:outline-none transition-colors"
                      />
                    </div>
                    <div>
                      <label htmlFor="lastName" className="block text-label-sm font-medium text-secondary mb-2">Last Name *</label>
                      <input
                        type="text"
                        id="lastName"
                        name="lastName"
                        value={formData.lastName}
                        onChange={handleChange}
                        required
                        className="w-full bg-surface-container border border-outline-variant/50 rounded-lg px-4 py-3 text-primary placeholder:text-secondary/50 focus:border-primary focus:outline-none transition-colors"
                      />
                    </div>
                  </div>
                </div>
              )}

              {step === 2 && (
                <div className="space-y-6">
                  <h2 className="text-headline-sm font-heading text-primary">Shipping Address</h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="sm:col-span-2">
                      <label htmlFor="address" className="block text-label-sm font-medium text-secondary mb-2">Address *</label>
                      <input
                        type="text"
                        id="address"
                        name="address"
                        value={formData.address}
                        onChange={handleChange}
                        required
                        className="w-full bg-surface-container border border-outline-variant/50 rounded-lg px-4 py-3 text-primary placeholder:text-secondary/50 focus:border-primary focus:outline-none transition-colors"
                        placeholder="House/Flat, Road, Area"
                      />
                    </div>
                    <div>
                      <label htmlFor="city" className="block text-label-sm font-medium text-secondary mb-2">City *</label>
                      <input
                        type="text"
                        id="city"
                        name="city"
                        value={formData.city}
                        onChange={handleChange}
                        required
                        className="w-full bg-surface-container border border-outline-variant/50 rounded-lg px-4 py-3 text-primary placeholder:text-secondary/50 focus:border-primary focus:outline-none transition-colors"
                      />
                    </div>
                    <div>
                      <label htmlFor="zipCode" className="block text-label-sm font-medium text-secondary mb-2">Postal Code *</label>
                      <input
                        type="text"
                        id="zipCode"
                        name="zipCode"
                        value={formData.zipCode}
                        onChange={handleChange}
                        required
                        className="w-full bg-surface-container border border-outline-variant/50 rounded-lg px-4 py-3 text-primary placeholder:text-secondary/50 focus:border-primary focus:outline-none transition-colors"
                      />
                    </div>
                    <div>
                      <label htmlFor="country" className="block text-label-sm font-medium text-secondary mb-2">Country</label>
                      <select
                        id="country"
                        name="country"
                        value={formData.country}
                        onChange={handleChange}
                        className="w-full bg-surface-container border border-outline-variant/50 rounded-lg px-4 py-3 text-primary focus:border-primary focus:outline-none transition-colors"
                      >
                        <option value="Bangladesh">Bangladesh</option>
                      </select>
                    </div>
                  </div>
                </div>
              )}

              {step === 3 && (
                <div className="space-y-6">
                  <h2 className="text-headline-sm font-heading text-primary">Payment Details</h2>
                  <div className="bg-surface-container-low rounded-xl p-6 border border-outline-variant/30 space-y-4">
                    <div>
                      <label htmlFor="cardName" className="block text-label-sm font-medium text-secondary mb-2">Name on Card *</label>
                      <input
                        type="text"
                        id="cardName"
                        name="cardName"
                        value={formData.cardName}
                        onChange={handleChange}
                        required
                        className="w-full bg-surface-container border border-outline-variant/50 rounded-lg px-4 py-3 text-primary placeholder:text-secondary/50 focus:border-primary focus:outline-none transition-colors"
                      />
                    </div>
                    <div>
                      <label htmlFor="cardNumber" className="block text-label-sm font-medium text-secondary mb-2">Card Number *</label>
                      <input
                        type="text"
                        id="cardNumber"
                        name="cardNumber"
                        value={formData.cardNumber}
                        onChange={handleChange}
                        required
                        maxLength={19}
                        className="w-full bg-surface-container border border-outline-variant/50 rounded-lg px-4 py-3 text-primary placeholder:text-secondary/50 focus:border-primary focus:outline-none transition-colors font-mono"
                        placeholder="1234 5678 9012 3456"
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label htmlFor="cardExpiry" className="block text-label-sm font-medium text-secondary mb-2">Expiry (MM/YY) *</label>
                        <input
                          type="text"
                          id="cardExpiry"
                          name="cardExpiry"
                          value={formData.cardExpiry}
                          onChange={handleChange}
                          required
                          maxLength={5}
                          className="w-full bg-surface-container border border-outline-variant/50 rounded-lg px-4 py-3 text-primary placeholder:text-secondary/50 focus:border-primary focus:outline-none transition-colors"
                          placeholder="12/28"
                        />
                      </div>
                      <div>
                        <label htmlFor="cardCVC" className="block text-label-sm font-medium text-secondary mb-2">CVC *</label>
                        <input
                          type="text"
                          id="cardCVC"
                          name="cardCVC"
                          value={formData.cardCVC}
                          onChange={handleChange}
                          required
                          maxLength={4}
                          className="w-full bg-surface-container border border-outline-variant/50 rounded-lg px-4 py-3 text-primary placeholder:text-secondary/50 focus:border-primary focus:outline-none transition-colors"
                          placeholder="123"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              )}

              <div className="flex justify-between pt-4 border-t border-outline-variant/30">
                {step > 1 && (
                  <button
                    type="button"
                    onClick={() => setStep(step - 1)}
                    className="px-6 py-3 border border-primary text-primary font-body font-medium text-label-md rounded-lg hover:bg-primary hover:text-on-primary transition-colors"
                  >
                    BACK
                  </button>
                )}
                <button
                  type="submit"
                  className="px-8 py-3 bg-primary text-on-primary font-body font-medium text-label-md rounded-lg hover:opacity-90 transition-opacity"
                >
                  {step < 3 ? "CONTINUE" : "PLACE ORDER"}
                </button>
              </div>
            </form>
          </div>

          <div className="lg:col-span-1">
            <div className="sticky top-24 bg-surface-container-low rounded-2xl p-6 border border-outline-variant/30 space-y-4">
              <h3 className="text-headline-sm font-heading text-primary border-b border-outline-variant/30 pb-4">Order Summary</h3>
              <div className="space-y-3 max-h-64 overflow-y-auto">
                {items.map((item) => (
                  <div key={item.id} className="flex gap-3">
                    <div className="w-16 h-16 rounded-lg overflow-hidden flex-shrink-0">
                      <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-body-md font-heading text-primary truncate">{item.name}</p>
                      <p className="text-body-sm text-secondary">{item.quantity} × {item.priceText}</p>
                    </div>
                  </div>
                ))}
              </div>
              <div className="border-t border-outline-variant/30 pt-4 space-y-2">
                <div className="flex justify-between text-body-md">
                  <span className="text-secondary">Subtotal</span>
                  <span className="text-primary">{totalPrice} TK</span>
                </div>
                <div className="flex justify-between text-body-md">
                  <span className="text-secondary">Shipping</span>
                  <span className="text-primary">Free</span>
                </div>
                <div className="flex justify-between text-headline-sm font-heading border-t border-outline-variant/30 pt-2">
                  <span className="text-primary">Total</span>
                  <span className="text-primary">{totalPrice} TK</span>
                </div>
              </div>
              <p className="text-body-sm text-secondary text-center">
                Secure checkout. Your data is protected.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}