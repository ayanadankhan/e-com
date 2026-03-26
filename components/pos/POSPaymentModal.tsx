// UI: Payment modal for POS terminal to handle cash/card payments.

'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { CreditCard, Banknote, CheckCircle, Receipt } from 'lucide-react';
import { usePOSCart } from '@/hooks/usePOSCart';
import { useTenant } from '@/hooks/useTenant';
import { formatCurrency } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from '@/components/ui/dialog';

interface POSPaymentModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  amount: number;
}

type PaymentMethod = 'CARD' | 'CASH' | null;

export function POSPaymentModal({ open, onOpenChange, amount }: POSPaymentModalProps) {
  const router = useRouter();
  const { slug } = useTenant();
  const { clearCart, items } = usePOSCart();
  
  const [method, setMethod] = useState<PaymentMethod>(null);
  const [tendered, setTendered] = useState<string>('');
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  // Demo generated Order ID
  const [orderId, setOrderId] = useState<string>('');

  const handleCharge = async () => {
    setLoading(true);
    
    // Simulate API call to create order
    await new Promise(resolve => setTimeout(resolve, 800));
    
    const newOrderId = `ORD-${Math.random().toString(36).substr(2, 9).toUpperCase()}`;
    setOrderId(newOrderId);
    setSuccess(true);
    setLoading(false);
    clearCart();
  };

  const cashTendered = parseFloat(tendered || '0');
  const changeDue = Math.max(0, cashTendered - amount);
  const canCharge = method === 'CARD' || (method === 'CASH' && cashTendered >= amount);

  if (success) {
    return (
      <Dialog open={open} onOpenChange={onOpenChange}>
        <DialogContent className="sm:max-w-md text-center">
          <div className="flex flex-col items-center justify-center py-6 space-y-4">
            <div className="h-16 w-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mb-2">
              <CheckCircle className="h-8 w-8" />
            </div>
            <DialogTitle className="text-2xl">Payment Successful!</DialogTitle>
            <DialogDescription className="text-lg">
              Order {orderId} completed
            </DialogDescription>
            
            {method === 'CASH' && changeDue > 0 && (
              <div className="bg-amber-100 dark:bg-amber-900/40 text-amber-800 dark:text-amber-200 p-4 rounded-lg w-full mt-4">
                <p className="font-semibold text-sm">Change Due</p>
                <p className="text-3xl font-bold">{formatCurrency(changeDue)}</p>
              </div>
            )}
            
            <div className="flex flex-col w-full gap-3 mt-8">
              <Button 
                variant="outline" 
                size="lg" 
                className="w-full gap-2"
                onClick={() => {
                  window.open(`/pos/${slug}/receipt/${orderId}`, '_blank');
                }}
              >
                <Receipt className="h-4 w-4" /> Print Receipt
              </Button>
              <Button 
                size="lg" 
                className="w-full"
                onClick={() => {
                  setSuccess(false);
                  setMethod(null);
                  setTendered('');
                  onOpenChange(false);
                }}
              >
                New Sale
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    );
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold flex justify-between items-center">
            <span>Payment</span>
            <span className="text-primary">{formatCurrency(amount)}</span>
          </DialogTitle>
          <DialogDescription>
            Select payment method below to complete the transaction.
          </DialogDescription>
        </DialogHeader>

        <div className="grid grid-cols-2 gap-4 py-4">
          <Button
            variant={method === 'CARD' ? 'default' : 'outline'}
            className="h-24 flex flex-col items-center justify-center gap-2"
            onClick={() => setMethod('CARD')}
          >
            <CreditCard className="h-8 w-8" />
            <span className="text-lg">Credit Card</span>
          </Button>
          <Button
            variant={method === 'CASH' ? 'default' : 'outline'}
            className="h-24 flex flex-col items-center justify-center gap-2"
            onClick={() => {
              setMethod('CASH');
              if (!tendered) setTendered(amount.toString());
            }}
          >
            <Banknote className="h-8 w-8" />
            <span className="text-lg">Cash</span>
          </Button>
        </div>

        {method === 'CASH' && (
          <div className="space-y-4 py-4 border-t">
            <div className="space-y-2">
              <label className="text-sm font-medium">Cash Tendered</label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">$</span>
                <Input 
                  type="number" 
                  autoFocus
                  className="pl-8 text-2xl h-14 font-semibold"
                  value={tendered}
                  onChange={(e) => setTendered(e.target.value)}
                  onFocus={(e) => e.target.select()}
                />
              </div>
            </div>
            
            <div className="grid grid-cols-4 gap-2">
              {[10, 20, 50, 100].map(val => (
                <Button key={val} variant="secondary" onClick={() => setTendered(val.toString())}>
                  ${val}
                </Button>
              ))}
              <Button onClick={() => setTendered(amount.toString())} variant="secondary" className="col-span-2">
                Exact Amount
              </Button>
            </div>

            <div className="flex justify-between items-center bg-muted p-4 rounded-lg">
              <span className="font-medium text-muted-foreground">Change Due:</span>
              <span className={`text-xl font-bold ${changeDue >= 0 ? 'text-primary' : 'text-destructive'}`}>
                {changeDue >= 0 ? formatCurrency(changeDue) : 'Insufficient'}
              </span>
            </div>
          </div>
        )}

        <DialogFooter className="mt-4 border-t pt-4">
          <Button variant="ghost" onClick={() => onOpenChange(false)}>Cancel</Button>
          <Button 
            size="lg" 
            className="px-8" 
            onClick={handleCharge} 
            disabled={!method || !canCharge || loading}
          >
            {loading ? 'Processing...' : `Charge ${formatCurrency(amount)}`}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
