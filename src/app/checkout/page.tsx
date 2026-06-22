"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { useCart } from "@/context/CartContext";
import { useToast } from "@/components/Toast";
import { formatPrice } from "@/lib/utils";
import Button from "@/components/Button";
import Input from "@/components/Input";
import SectionHeading from "@/components/SectionHeading";

interface FormData {
  email: string;
  firstName: string;
  lastName: string;
  address: string;
  city: string;
  state: string;
  zipCode: string;
  country: string;
  phone: string;
}

interface FormErrors {
  [key: string]: string;
}

export default function CheckoutPage() {
  const router = useRouter();
  const { state, subtotal, discount, total, clearCart } = useCart();
  const { showToast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState<FormData>({
    email: "",
    firstName: "",
    lastName: "",
    address: "",
    city: "",
    state: "",
    zipCode: "",
    country: "US",
    phone: "",
  });
  const [errors, setErrors] = useState<FormErrors>({});

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};

    if (!formData.email) {
      newErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Invalid email address";
    }

    if (!formData.firstName) newErrors.firstName = "First name is required";
    if (!formData.lastName) newErrors.lastName = "Last name is required";
    if (!formData.address) newErrors.address = "Address is required";
    if (!formData.city) newErrors.city = "City is required";
    if (!formData.state) newErrors.state = "State is required";
    if (!formData.zipCode) newErrors.zipCode = "ZIP code is required";
    if (!formData.phone) newErrors.phone = "Phone number is required";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => {
        const copy = { ...prev };
        delete copy[name];
        return copy;
      });
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsSubmitting(true);

    // Simulate order processing
    // TODO: Replace with actual payment gateway integration (Stripe/Razorpay)
    await new Promise((resolve) => setTimeout(resolve, 1500));

    clearCart();
    showToast("Order placed successfully!", "success");
    router.push("/order-success");
  };

  if (state.items.length === 0) {
    router.push("/cart");
    return null;
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      <SectionHeading
        title="Checkout"
        subtitle="Complete your order"
        align="left"
        className="mb-8!"
      />

      <form onSubmit={handleSubmit}>
        <div className="grid lg:grid-cols-3 gap-8 lg:gap-12">
          <div className="lg:col-span-2 space-y-8">
            {/* Contact */}
            <div className="p-6 sm:p-8 rounded-xl bg-white border border-border/50">
              <h2 className="text-lg font-semibold text-primary mb-6">
                Contact Information
              </h2>
              <Input
                label="Email"
                type="email"
                name="email"
                placeholder="your@email.com"
                value={formData.email}
                onChange={handleChange}
                error={errors.email}
              />
            </div>

            {/* Shipping */}
            <div className="p-6 sm:p-8 rounded-xl bg-white border border-border/50">
              <h2 className="text-lg font-semibold text-primary mb-6">
                Shipping Address
              </h2>
              <div className="grid sm:grid-cols-2 gap-4">
                <Input
                  label="First Name"
                  name="firstName"
                  placeholder="John"
                  value={formData.firstName}
                  onChange={handleChange}
                  error={errors.firstName}
                />
                <Input
                  label="Last Name"
                  name="lastName"
                  placeholder="Doe"
                  value={formData.lastName}
                  onChange={handleChange}
                  error={errors.lastName}
                />
              </div>
              <div className="mt-4">
                <Input
                  label="Address"
                  name="address"
                  placeholder="123 Main Street"
                  value={formData.address}
                  onChange={handleChange}
                  error={errors.address}
                />
              </div>
              <div className="grid sm:grid-cols-3 gap-4 mt-4">
                <Input
                  label="City"
                  name="city"
                  placeholder="New York"
                  value={formData.city}
                  onChange={handleChange}
                  error={errors.city}
                />
                <Input
                  label="State"
                  name="state"
                  placeholder="NY"
                  value={formData.state}
                  onChange={handleChange}
                  error={errors.state}
                />
                <Input
                  label="ZIP Code"
                  name="zipCode"
                  placeholder="10001"
                  value={formData.zipCode}
                  onChange={handleChange}
                  error={errors.zipCode}
                />
              </div>
              <div className="mt-4">
                <Input
                  label="Phone"
                  type="tel"
                  name="phone"
                  placeholder="+1 (555) 123-4567"
                  value={formData.phone}
                  onChange={handleChange}
                  error={errors.phone}
                />
              </div>
            </div>

            {/* Payment placeholder */}
            <div className="p-6 sm:p-8 rounded-xl bg-white border border-border/50">
              <h2 className="text-lg font-semibold text-primary mb-4">
                Payment Method
              </h2>
              {/* TODO: Integrate real payment gateway (Stripe / Razorpay) */}
              <div className="bg-muted-light rounded-lg p-4 text-center">
                <div className="flex items-center justify-center gap-4 mb-3">
                  <span className="text-sm font-medium text-primary">
                    Stripe
                  </span>
                  <span className="text-muted">|</span>
                  <span className="text-sm font-medium text-primary">
                    Razorpay
                  </span>
                </div>
                <p className="text-xs text-muted">
                  Payment gateway integration ready. Add your API keys here.
                </p>
              </div>
            </div>
          </div>

          {/* Order Summary Sidebar */}
          <div className="lg:col-span-1">
            <div className="sticky top-32 space-y-6">
              <div className="p-5 rounded-xl bg-white border border-border/50">
                <h3 className="text-sm font-semibold text-primary mb-4">
                  Order Summary
                </h3>

                <div className="space-y-3">
                  {state.items.map((item) => (
                    <div key={item.id} className="flex gap-3">
                      <div className="relative w-14 h-14 rounded-lg overflow-hidden bg-muted-light flex-shrink-0">
                        <Image
                          src={item.image}
                          alt={item.name}
                          fill
                          className="object-cover"
                          sizes="56px"
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-primary truncate">
                          {item.name}
                        </p>
                        <p className="text-xs text-muted">
                          Qty: {item.quantity}
                        </p>
                        <p className="text-sm font-semibold text-primary">
                          {formatPrice(
                            (item.salePrice ?? item.price) * item.quantity
                          )}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-4 pt-4 border-t border-border space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted">Subtotal</span>
                    <span className="text-primary">{formatPrice(subtotal)}</span>
                  </div>
                  {discount > 0 && (
                    <div className="flex justify-between text-success">
                      <span>Discount</span>
                      <span>-{formatPrice(discount)}</span>
                    </div>
                  )}
                  <div className="flex justify-between">
                    <span className="text-muted">Shipping</span>
                    <span className="text-success">Free</span>
                  </div>
                  <div className="flex justify-between font-semibold text-primary text-base pt-2 border-t border-border">
                    <span>Total</span>
                    <span>{formatPrice(total)}</span>
                  </div>
                </div>
              </div>

              <Button
                type="submit"
                size="lg"
                fullWidth
                isLoading={isSubmitting}
              >
                Place Order
              </Button>

              <p className="text-xs text-center text-muted">
                By placing this order, you agree to our{" "}
                <Link href="/terms" className="underline hover:text-accent">
                  Terms & Conditions
                </Link>{" "}
                and{" "}
                <Link href="/privacy-policy" className="underline hover:text-accent">
                  Privacy Policy
                </Link>
              </p>
            </div>
          </div>
        </div>
      </form>
    </div>
  );
}
