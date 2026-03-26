// UI: Printable receipt layout

'use client';

import { Order } from '@/types';
import { formatCurrency, formatDate } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Printer } from 'lucide-react';

interface POSReceiptViewProps {
  order: Order;
  tenantName: string;
  storeAddress?: string;
}

export function POSReceiptView({ order, tenantName, storeAddress = '123 Commerce St\nCity, State 12345' }: POSReceiptViewProps) {
  
  const handlePrint = () => {
    window.print();
  };

  const formattedDate = new Date(order.createdAt).toLocaleString();

  return (
    <div className="flex flex-col items-center p-8 bg-zinc-100 min-h-screen">
      
      <div className="no-print w-full max-w-sm mb-6 flex justify-end">
        <Button onClick={handlePrint} className="gap-2 shadow-lg">
          <Printer className="h-4 w-4" /> Print Receipt
        </Button>
      </div>

      <div className="receipt-container bg-white text-black p-8 shadow-sm w-full max-w-[300px] font-mono text-sm border-t-8 border-t-black border-dashed border-b-8 border-b-black">
        {/* Header */}
        <div className="text-center mb-6">
          <h2 className="text-xl font-bold uppercase">{tenantName}</h2>
          <p className="whitespace-pre-line text-xs mt-2">{storeAddress}</p>
        </div>

        {/* Order Info */}
        <div className="border-t border-b border-black py-2 mb-4 text-xs space-y-1">
          <div className="flex justify-between">
            <span>Date:</span>
            <span>{formattedDate}</span>
          </div>
          <div className="flex justify-between">
            <span>Order #:</span>
            <span>{order.orderNumber}</span>
          </div>
          <div className="flex justify-between">
            <span>Cashier:</span>
            <span>Register 1</span>
          </div>
        </div>

        {/* Items */}
        <table className="w-full text-xs text-left mb-4">
          <thead>
            <tr className="border-b border-black/50">
              <th className="py-1">Item</th>
              <th className="py-1 text-center">Qty</th>
              <th className="py-1 text-right">Price</th>
            </tr>
          </thead>
          <tbody>
            {order.items.map((item, idx) => (
              <tr key={idx} className="border-b border-dashed border-gray-300">
                <td className="py-2 pr-2">
                  <div className="font-semibold line-clamp-1">{item.name}</div>
                  <div className="text-[10px] text-gray-500">@{formatCurrency(item.price)}</div>
                </td>
                <td className="py-2 text-center align-top">{item.quantity}</td>
                <td className="py-2 text-right align-top font-medium">
                  {formatCurrency(item.price * item.quantity)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {/* Totals */}
        <div className="space-y-1 text-xs border-b border-black pb-4 mb-4">
          <div className="flex justify-between">
            <span>Subtotal:</span>
            <span>{formatCurrency(order.subtotal)}</span>
          </div>
          <div className="flex justify-between text-gray-600">
            <span>Tax (10%):</span>
            <span>{formatCurrency(order.tax)}</span>
          </div>
          <div className="flex justify-between text-gray-600">
            <span>Discount:</span>
            <span>- $0.00</span>
          </div>
          <div className="flex justify-between text-base border-t border-black pt-2 mt-2 font-bold">
            <span>Total:</span>
            <span>{formatCurrency(order.total)}</span>
          </div>
        </div>
        
        {/* Footer */}
        <div className="text-center text-xs space-y-4 pt-4">
          <Barcode orderNumber={order.orderNumber} />
          <p className="font-bold">THANK YOU FOR SHOPPING!</p>
          <p className="text-[10px] text-gray-500">Return policy: 30 days with receipt.</p>
        </div>
      </div>
      
      {/* Hide elements when printing */}
      <style dangerouslySetInnerHTML={{__html: `
        @media print {
          body * {
            visibility: hidden;
          }
          .receipt-container, .receipt-container * {
            visibility: visible;
          }
          .receipt-container {
            position: absolute;
            left: 0;
            top: 0;
            margin: 0;
            padding: 2mm;
            width: 80mm;
            box-shadow: none;
            border: none;
          }
          .no-print {
            display: none !important;
          }
        }
      `}} />
    </div>
  );
}

// Simple CSS barcode generator for demo purposes
function Barcode({ orderNumber }: { orderNumber: string }) {
  // deterministic pseudo-random bars based on ordernumber length
  const bars = Array.from({ length: 40 }).map((_, i) => {
    const isThick = (orderNumber.charCodeAt(i % orderNumber.length) * i) % 3 === 0;
    const isMedium = (orderNumber.charCodeAt(i % orderNumber.length) * i) % 5 === 0;
    const width = isThick ? '3px' : isMedium ? '2px' : '1px';
    const bg = i % 7 === 0 ? 'transparent' : 'black';
    return <div key={i} style={{ width, height: '40px', backgroundColor: bg, display: 'inline-block' }} />;
  });

  return (
    <div className="flex flex-col items-center justify-center space-y-1 opacity-80">
      <div className="flex w-full justify-center max-w-[200px] overflow-hidden">
        {bars}
      </div>
      <span className="text-[10px] tracking-[4px]">{orderNumber}</span>
    </div>
  );
}
