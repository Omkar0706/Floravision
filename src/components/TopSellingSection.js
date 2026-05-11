"use client";
import SectionTitle from './SectionTitle'
import PlantCard from './PlantCard'
import { topSellingPlants } from '../data/plants'

export default function TopSellingSection() {
  return (
    <section style={{ padding: '80px 48px 100px', background: '#0f1a10' }}>
      <div style={{ maxWidth: 1280, margin: '0 auto' }}>
        <SectionTitle title="Our Top Selling Plants" />
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(3, 1fr)',
          gap: 40,
          /* row gap larger so overflow images don't clip into row above */
          rowGap: 20,
        }}>
          {topSellingPlants.map(plant => (
            <PlantCard key={plant.id} plant={plant} />
          ))}
        </div>
      </div>
    </section>
  )
}