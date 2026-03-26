// UI: Numeric keypad for qty/discount entry on touchscreen

'use client';

import { Button } from '@/components/ui/button';
import { Delete } from 'lucide-react';

interface POSNumpadProps {
  onValueChange: (val: string) => void;
  value: string;
}

export function POSNumpad({ onValueChange, value }: POSNumpadProps) {
  const handlePress = (num: string) => {
    onValueChange(value + num);
  };

  const handleBackspace = () => {
    onValueChange(value.slice(0, -1));
  };

  const clear = () => {
    onValueChange('');
  };

  return (
    <div className="grid grid-cols-3 gap-2">
      {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((num) => (
        <Button 
          key={num} 
          variant="outline" 
          className="h-16 text-2xl font-mono active:scale-95 transition-transform"
          onClick={() => handlePress(num.toString())}
        >
          {num}
        </Button>
      ))}
      <Button 
        variant="outline" 
        className="h-16 text-lg font-bold text-destructive active:scale-95 transition-transform"
        onClick={clear}
      >
        C
      </Button>
      <Button 
        variant="outline" 
        className="h-16 text-2xl font-mono active:scale-95 transition-transform"
        onClick={() => handlePress('0')}
      >
        0
      </Button>
      <Button 
        variant="outline" 
        className="h-16 text-2xl font-mono active:scale-95 transition-transform bg-muted"
        onClick={handleBackspace}
      >
        <Delete className="h-6 w-6" />
      </Button>
    </div>
  );
}
