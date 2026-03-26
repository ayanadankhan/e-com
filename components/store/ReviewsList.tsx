// UI: Displays product reviews with star ratings and comments.

import { Star } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { formatDistanceToNow } from 'date-fns';

interface Review {
  id: string;
  authorName: string;
  authorAvatar?: string;
  rating: number;
  date: string;
  content: string;
}

interface ReviewsListProps {
  productId: string;
  reviews?: Review[];
}

export function ReviewsList({ productId, reviews = [] }: ReviewsListProps) {
  // Demo data if none provided
  const demoReviews: Review[] = reviews.length > 0 ? reviews : [
    {
      id: '1',
      authorName: 'Alex Johnson',
      rating: 5,
      date: new Date(Date.now() - 1000 * 60 * 60 * 24 * 5).toISOString(),
      content: 'Absolutely love this product! The quality is amazing and it arrived faster than expected.',
    },
    {
      id: '2',
      authorName: 'Sarah Smith',
      rating: 4,
      date: new Date(Date.now() - 1000 * 60 * 60 * 24 * 12).toISOString(),
      content: 'Very good, exactly as described. Dropped one star because I wish it came in more colors.',
    }
  ];

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <h3 className="text-2xl font-bold tracking-tight">Customer Reviews</h3>
        <div className="flex items-center gap-2">
          <div className="flex">
            {[1, 2, 3, 4, 5].map((star) => (
              <Star key={star} className="h-5 w-5 fill-primary text-primary" />
            ))}
          </div>
          <span className="font-semibold text-lg">4.8</span>
          <span className="text-muted-foreground">({demoReviews.length} reviews)</span>
        </div>
      </div>
      
      <div className="space-y-6">
        {demoReviews.map((review) => (
          <div key={review.id} className="flex gap-4 p-4 rounded-xl border bg-card">
            <Avatar className="h-10 w-10">
              <AvatarImage src={review.authorAvatar} />
              <AvatarFallback>{review.authorName.substring(0, 2).toUpperCase()}</AvatarFallback>
            </Avatar>
            <div className="flex-1 space-y-1">
              <div className="flex items-center justify-between">
                <p className="text-sm font-medium">{review.authorName}</p>
                <p className="text-xs text-muted-foreground">
                  {formatDistanceToNow(new Date(review.date), { addSuffix: true })}
                </p>
              </div>
              <div className="flex items-center pt-1 pb-2">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star 
                    key={star} 
                    className={`h-3 w-3 ${star <= review.rating ? 'fill-primary text-primary' : 'text-muted'}`} 
                  />
                ))}
              </div>
              <p className="text-sm text-foreground/90">{review.content}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
