"use client";
import React, { useState } from "react";
import Section from "@/app/components/Section";
import Input from "@/app/components/Input";
import { useCart } from "@/app/context/CartContext";
import OrderConfirmationModal from "@/app/components/OrderConfirmationModal";

export default function CheckoutPage() {
  const { cartItems } = useCart();

  const total = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );
  const SHIPPING = 50;
  const VAT_RATE = 0.2;
  const vat = total * VAT_RATE;
  const grandTotal = total + SHIPPING + vat;

  const [payment, setPayment] = useState("e-money");
  const [showModal, setShowModal] = useState(false);
  const [errors, setErrors] = useState({});
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    zip: "",
    city: "",
    country: "",
    eMoneyNumber: "",
    eMoneyPIN: "",
  });

  const validateForm = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = "Name is required";
    if (!/\S+@\S+\.\S+/.test(formData.email))
      newErrors.email = "Enter a valid email";
    if (!formData.phone.trim()) newErrors.phone = "Phone number required";
    if (!formData.address.trim()) newErrors.address = "Address required";
    if (!formData.zip.trim()) newErrors.zip = "ZIP required";
    if (!formData.city.trim()) newErrors.city = "City required";
    if (!formData.country.trim()) newErrors.country = "Country required";

    if (payment === "e-money") {
      if (!formData.eMoneyNumber.trim())
        newErrors.eMoneyNumber = "e-Money number required";
      if (!formData.eMoneyPIN.trim())
        newErrors.eMoneyPIN = "e-Money PIN required";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (field, e) => {
    const value = e.target.value;
    setFormData((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => ({ ...prev, [field]: "" }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validateForm()) setShowModal(true);
  };

  return (
    <section className="bg-[#FAFAFA] min-h-screen py-16 px-6 lg:px-24">
      <div className="max-w-5xl mx-auto bg-white rounded-lg p-8 lg:p-12 shadow-md">
        <h1 className="text-3xl font-bold uppercase tracking-widest mb-10">
          Checkout
        </h1>

        <form onSubmit={handleSubmit} className="grid gap-10 lg:grid-cols-2">
          {/* Left - Form Section */}
          <div className="flex flex-col gap-10">
            <Section title="Billing Details">
              <Input
                label="Name"
                placeholder="Alexei Ward"
                value={formData.name}
                onChange={(e) => handleChange("name", e)}
                error={errors.name}
              />
              <Input
                label="Email Address"
                placeholder="alexei@mail.com"
                value={formData.email}
                onChange={(e) => handleChange("email", e)}
                error={errors.email}
              />
              <Input
                label="Phone Number"
                placeholder="+1 202-555-0136"
                value={formData.phone}
                onChange={(e) => handleChange("phone", e)}
                error={errors.phone}
              />
            </Section>

            <Section title="Shipping Info">
              <Input
                label="Address"
                placeholder="1137 Williams Avenue"
                value={formData.address}
                onChange={(e) => handleChange("address", e)}
                error={errors.address}
              />
              <Input
                label="ZIP Code"
                placeholder="10001"
                value={formData.zip}
                onChange={(e) => handleChange("zip", e)}
                error={errors.zip}
              />
              <Input
                label="City"
                placeholder="New York"
                value={formData.city}
                onChange={(e) => handleChange("city", e)}
                error={errors.city}
              />
              <Input
                label="Country"
                placeholder="United States"
                value={formData.country}
                onChange={(e) => handleChange("country", e)}
                error={errors.country}
              />
            </Section>

            <Section title="Payment Details">
              <p className="text-sm font-semibold">Payment Method</p>
              <div className="flex flex-col gap-3">
                <label className="border border-gray-300 rounded-md py-3 px-4 flex items-center gap-3 cursor-pointer hover:border-[#D87D4A] transition">
                  <input
                    type="radio"
                    name="payment"
                    value="e-money"
                    checked={payment === "e-money"}
                    onChange={() => setPayment("e-money")}
                  />
                  e-Money
                </label>
                <label className="border border-gray-300 rounded-md py-3 px-4 flex items-center gap-3 cursor-pointer hover:border-[#D87D4A] transition">
                  <input
                    type="radio"
                    name="payment"
                    value="cash"
                    checked={payment === "cash"}
                    onChange={() => setPayment("cash")}
                  />
                  Cash on Delivery
                </label>
              </div>

              {payment === "e-money" && (
                <div className="grid md:grid-cols-2 gap-4 mt-6">
                  <Input
                    label="e-Money Number"
                    placeholder="238521993"
                    value={formData.eMoneyNumber}
                    onChange={(e) => handleChange("eMoneyNumber", e)}
                    error={errors.eMoneyNumber}
                  />
                  <Input
                    label="e-Money PIN"
                    placeholder="6891"
                    value={formData.eMoneyPIN}
                    onChange={(e) => handleChange("eMoneyPIN", e)}
                    error={errors.eMoneyPIN}
                  />
                </div>
              )}
            </Section>
          </div>

          {/* Right - Summary Section */}
          <div className="bg-[#F1F1F1] rounded-lg p-6 h-fit">
            <h2 className="uppercase font-bold text-lg mb-6 tracking-wide">
              Summary
            </h2>
            {cartItems.length > 0 ? (
              <div className="flex flex-col gap-3">
                {cartItems.map((item) => (
                  <div key={item.id} className="flex justify-between text-sm">
                    <span>{item.name}</span>
                    <span>${item.price * item.quantity}</span>
                  </div>
                ))}
                <hr className="my-4 border-gray-300" />
                <div className="flex justify-between font-bold">
                  <span>Subtotal</span>
                  <span>$ {total.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-sm text-gray-600">
                  <span>Shipping</span>
                  <span>$ {SHIPPING.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-sm text-gray-600">
                  <span>VAT (Included)</span>
                  <span>$ {vat.toFixed(2)}</span>
                </div>
                <hr className="my-4 border-gray-300" />
                <div className="flex justify-between font-bold text-lg">
                  <span>Grand Total</span>
                  <span className="text-[#D87D4A]">
                    $ {grandTotal.toLocaleString()}
                  </span>
                </div>
              </div>
            ) : (
              <p className="text-gray-500 text-sm">Your cart is empty.</p>
            )}
            <button
              type="submit"
              className="bg-[#D87D4A] hover:bg-[#FBAF85] text-white w-full py-3 mt-6 uppercase font-semibold tracking-wider rounded-md"
            >
              Continue & Pay
            </button>
          </div>
        </form>
      </div>

      {showModal && (
        <OrderConfirmationModal
          cart={cartItems}
          grandTotal={grandTotal}
          onClose={() => setShowModal(false)}
        />
      )}
    </section>
  );
}
