"use client";
import SectionTitle from './SectionTitle'
import TestimonialCard from './TestimonialCard'
import { reviews } from '../data/plants'

export default function CustomerReviews() {
  return (
    <section style={{ padding: '80px 48px', background: '#131f14' }}>
      <div style={{ maxWidth: 1280, margin: '0 auto' }}>
        <SectionTitle title="Customer Review" />
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 22 }}>
          {reviews.map(review => (
            <TestimonialCard key={review.id} review={review} />
          ))}
        </div>
      </div>
    </section>
  )
}

