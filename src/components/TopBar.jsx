import React from 'react';
import { PhoneIcon, MailIcon, LocationIcon } from './ToolIcons';

export default function TopBar() {
  return (
    <div className="topstrip" role="region" aria-label="Quick Contact Information">
      <div className="wrap topstrip-inner">
        <div className="topstrip-left">
          <span className="topstrip-item location-item">
            <LocationIcon width={13} height={13} stroke="#0284C7" />
            <span>Ganapathy, Coimbatore – 641 006, India</span>
          </span>
          <span className="topstrip-divider">•</span>
          <span className="topstrip-item">
            <span className="topstrip-pill">B2B Direct Supply & Pan-India Dispatch</span>
          </span>
        </div>

        <div className="topstrip-right">
          <span className="topstrip-item">
            <PhoneIcon width={13} height={13} stroke="#0284C7" />
            <a href="tel:+919092531531">+91 90925 31531</a>
            <span className="phone-sep">/</span>
            <a href="tel:+919087000531">90870 00531</a>
          </span>

          <span className="topstrip-divider">•</span>

          <span className="topstrip-item">
            <MailIcon width={13} height={13} stroke="#0284C7" />
            <a href="mailto:sptools531@gmail.com">sptools531@gmail.com</a>
          </span>
        </div>
      </div>
    </div>
  );
}
