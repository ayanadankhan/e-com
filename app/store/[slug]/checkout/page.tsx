import { CheckoutSteps } from '@/components/store/CheckoutSteps';
import { OrderSummaryCard } from '@/components/store/OrderSummaryCard';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';

export default async function CheckoutPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;

  return (
    <div className="container mx-auto px-4 py-8 pb-24 md:pb-8 bg-zinc-50 dark:bg-zinc-950 min-h-screen">
      <div className="mb-8">
        <CheckoutSteps currentStep={2} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-7 space-y-8">
          
          <div className="bg-card border rounded-2xl p-6 shadow-sm">
            <h2 className="text-xl font-bold mb-4">Contact Information</h2>
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="email">Email address</Label>
                <Input id="email" type="email" placeholder="you@example.com" />
              </div>
            </div>
          </div>

          <div className="bg-card border rounded-2xl p-6 shadow-sm">
            <h2 className="text-xl font-bold mb-4">Shipping Address</h2>
            <div className="grid grid-cols-2 gap-4">
              <div className="grid gap-2">
                <Label htmlFor="first-name">First name</Label>
                <Input id="first-name" />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="last-name">Last name</Label>
                <Input id="last-name" />
              </div>
              <div className="grid gap-2 col-span-2">
                <Label htmlFor="address">Address</Label>
                <Input id="address" />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="city">City</Label>
                <Input id="city" />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="postal-code">Postal code</Label>
                <Input id="postal-code" />
              </div>
            </div>
          </div>

          <div className="bg-card border rounded-2xl p-6 shadow-sm">
            <h2 className="text-xl font-bold mb-4">Payment Method</h2>
            <RadioGroup defaultValue="card" className="grid gap-4">
              <div className="flex items-center space-x-2 border rounded-xl p-4 cursor-pointer hover:bg-muted/50 transition bg-background">
                <RadioGroupItem value="card" id="card" />
                <Label htmlFor="card" className="flex-1 cursor-pointer font-medium">Credit Card</Label>
              </div>
              <div className="flex items-center space-x-2 border rounded-xl p-4 cursor-pointer hover:bg-muted/50 transition bg-background">
                <RadioGroupItem value="paypal" id="paypal" />
                <Label htmlFor="paypal" className="flex-1 cursor-pointer font-medium">PayPal</Label>
              </div>
            </RadioGroup>
          </div>
          
          <Button size="lg" className="w-full text-lg h-14 rounded-xl shadow-md">
            Pay Now
          </Button>

        </div>

        <div className="lg:col-span-5 h-[calc(100vh-200px)] lg:sticky lg:top-8">
          <OrderSummaryCard tenantSlug={slug} />
        </div>
      </div>
    </div>
  );
}
