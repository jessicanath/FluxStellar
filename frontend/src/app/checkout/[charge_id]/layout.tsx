import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Checkout | FluxStellar",
  description: "Complete your USDC payment securely via FluxStellar hosted checkout.",
};

export default function CheckoutLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
