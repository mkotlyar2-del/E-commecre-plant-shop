import { Droplet, Sun, Wind, Thermometer } from 'lucide-react';

export function CareGuide() {
  return (
    <div className="min-h-screen">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h1 className="text-4xl md:text-5xl mb-4" style={{ fontFamily: 'Playfair Display, serif' }}>
          Plant Care Guide
        </h1>
        <p className="text-lg text-muted-foreground mb-12">
          Everything you need to know to keep your plants thriving
        </p>

        <div className="space-y-8">
          {/* Watering */}
          <div className="bg-white rounded-lg p-6 shadow-sm">
            <div className="flex items-center gap-3 mb-4">
              <div className="bg-[#A2D2FF] p-3 rounded-full">
                <Droplet className="w-6 h-6 text-white" />
              </div>
              <h2 className="text-2xl" style={{ fontFamily: 'Playfair Display, serif' }}>
                Watering
              </h2>
            </div>
            <p className="text-foreground leading-relaxed mb-4">
              The most common cause of houseplant death is overwatering. Always check the soil before watering – stick your finger about an inch deep. If it feels dry, it's time to water.
            </p>
            <ul className="list-disc list-inside space-y-2 text-muted-foreground">
              <li>Most houseplants prefer their soil to dry out slightly between waterings</li>
              <li>Use room temperature water to avoid shocking the roots</li>
              <li>Ensure pots have drainage holes to prevent root rot</li>
              <li>Adjust watering frequency based on season – less in winter, more in summer</li>
            </ul>
          </div>

          {/* Light */}
          <div className="bg-white rounded-lg p-6 shadow-sm">
            <div className="flex items-center gap-3 mb-4">
              <div className="bg-[#FDB750] p-3 rounded-full">
                <Sun className="w-6 h-6 text-white" />
              </div>
              <h2 className="text-2xl" style={{ fontFamily: 'Playfair Display, serif' }}>
                Light Requirements
              </h2>
            </div>
            <p className="text-foreground leading-relaxed mb-4">
              Different plants have different light needs. Understanding these requirements is crucial for healthy growth.
            </p>
            <ul className="list-disc list-inside space-y-2 text-muted-foreground">
              <li><strong>Bright, indirect light:</strong> Near a window but not in direct sun (most tropical plants)</li>
              <li><strong>Medium light:</strong> A few feet from a window or in filtered light</li>
              <li><strong>Low light:</strong> North-facing windows or corners of rooms (snake plants, pothos)</li>
              <li>Rotate plants regularly for even growth</li>
            </ul>
          </div>

          {/* Humidity */}
          <div className="bg-white rounded-lg p-6 shadow-sm">
            <div className="flex items-center gap-3 mb-4">
              <div className="bg-[#8D6E63] p-3 rounded-full">
                <Wind className="w-6 h-6 text-white" />
              </div>
              <h2 className="text-2xl" style={{ fontFamily: 'Playfair Display, serif' }}>
                Humidity
              </h2>
            </div>
            <p className="text-foreground leading-relaxed mb-4">
              Many houseplants are native to humid tropical environments and appreciate extra moisture in the air.
            </p>
            <ul className="list-disc list-inside space-y-2 text-muted-foreground">
              <li>Mist leaves regularly with a spray bottle</li>
              <li>Group plants together to create a humid microclimate</li>
              <li>Use a humidifier in dry environments</li>
              <li>Place plants on pebble trays filled with water</li>
            </ul>
          </div>

          {/* Temperature */}
          <div className="bg-white rounded-lg p-6 shadow-sm">
            <div className="flex items-center gap-3 mb-4">
              <div className="bg-[#2D5A27] p-3 rounded-full">
                <Thermometer className="w-6 h-6 text-white" />
              </div>
              <h2 className="text-2xl" style={{ fontFamily: 'Playfair Display, serif' }}>
                Temperature
              </h2>
            </div>
            <p className="text-foreground leading-relaxed mb-4">
              Most houseplants prefer temperatures between 65-75°F (18-24°C) during the day.
            </p>
            <ul className="list-disc list-inside space-y-2 text-muted-foreground">
              <li>Avoid placing plants near heating vents or air conditioners</li>
              <li>Keep plants away from cold drafts and windows in winter</li>
              <li>Most plants can tolerate a 10-15°F drop at night</li>
              <li>Sudden temperature changes can cause stress and leaf drop</li>
            </ul>
          </div>

          {/* General Tips */}
          <div className="bg-[#F5F3F0] rounded-lg p-6">
            <h2 className="text-2xl mb-4" style={{ fontFamily: 'Playfair Display, serif' }}>
              General Tips for Success
            </h2>
            <ul className="space-y-3 text-foreground">
              <li>🌱 <strong>Start simple:</strong> Begin with easy-care plants like pothos or snake plants</li>
              <li>🧹 <strong>Keep leaves clean:</strong> Dust leaves monthly to help photosynthesis</li>
              <li>✂️ <strong>Prune regularly:</strong> Remove dead or yellowing leaves to encourage new growth</li>
              <li>🌿 <strong>Fertilize wisely:</strong> Feed during growing season (spring and summer)</li>
              <li>👀 <strong>Observe your plants:</strong> They'll tell you what they need through their appearance</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
