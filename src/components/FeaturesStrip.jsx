import React from 'react';

export default function FeaturesStrip() {
  const features = [
    {
      title: 'Fast Delivery',
      desc: 'Dispatched quickly to dealers across South India.'
    },
    {
      title: 'Tested Quality',
      desc: 'Every batch checked before it leaves the facility.'
    },
    {
      title: 'Genuine Materials',
      desc: 'Chrome vanadium and hardened carbon steel only.'
    },
    {
      title: 'Dealer Support',
      desc: 'Direct line to our team for stock and enquiries.'
    }
  ];

  return (
    <section className="features-strip" aria-label="Key Features">
      <div className="wrap">
        <div className="features-strip-inner">
          {features.map((item, index) => (
            <div className="feature-strip-item" key={index}>
              <div className="feature-strip-body">
                <strong>{item.title}</strong>
                <span>{item.desc}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
