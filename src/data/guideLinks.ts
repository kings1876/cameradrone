// Which buying guides each page links to, so category and home pages pass authority to the guides that rank
// and shoppers on a category find the matching advice. Slugs must exist in blogPosts.ts (checked in guidesFor).
import { BLOG_POSTS } from './content';

const HOME = [
  'buy-dji-mini-5-pro-fly-more-combo-australia-rc-n3-vs-rc-2-vs-plus-price-and-what-each-adds',
  'longest-range-drone-australia-2026-ten-dji-drones-compared-by-video-link-flight-time-and-price',
  'buy-dji-phantom-4-australia-pro-rtk-se-price-multispectral-versions-d-rtk-and-what-to-buy-instead',
  'best-rtk-drone-australia-2026-mavic-3-enterprise-matrice-4e-phantom-4-rtk-zenmuse-p1-compared-with-setup-costs',
  'buy-dji-drone-battery-australia-prices-every-model-cost-per-minute-hubs-and-combo-sums',
  'best-drone-accessories-australia-what-to-buy-first-for-dji-mini-flip-neo-air-and-mavic-with-kit-costs',
  'buy-dji-rc-2-australia-price-rc-2-vs-rc-n3-vs-rc-pro-compatible-drones-and-combo-savings',
  'dji-flip-vs-neo-2-which-to-buy-price-flight-time-sensing-and-battery-cost-compared',
  'buy-dji-mavic-4-pro-australia-price-fly-more-combo-battery-hub-sums-mavic-4-pro-vs-mavic-3-pro',
  'which-dji-mini-to-buy-mini-5-pro-vs-mini-4-pro-vs-mini-3-compared-by-price-sensor-and-flight-time',
  'best-fpv-drone-australia-2026-avata-2-avata-360-neo-motion-kits-compared-for-beginners',
  'buy-dji-air-3-australia-price-fly-more-combo-rc-2-battery-sums-air-3-vs-air-3s',
  'best-camera-drone-australia-2026-dji-picks-by-budget-video-travel-and-photography',
  'buy-dji-inspire-3-australia-price-rc-plus-propeller-guard-inspire-3-vs-mavic-4-pro',
  'buy-dji-neo-australia-price-fly-more-combo-motion-fly-more-combo-neo-vs-neo-2',
  'what-is-a-drone-gimbal-1-axis-2-axis-3-axis-explained-which-dji-drones-have-one',
  'buy-cheap-drone-with-camera-australia-dji-drones-from-249-neo-neo-2-mini-4k-mini-3-lito-1-flip',
  'buy-dji-mavic-3-pro-australia-price-fly-more-combos-cine-premium-vs-mavic-4-pro',
  'buy-dji-mavic-3-enterprise-australia-price-worry-free-combos-rtk-mavic-3e-vs-3t-vs-3m',
  'buy-dji-avata-2-australia-price-fly-smart-vs-fly-more-combo-goggles-n3-vs-goggles-3',
  'buy-survey-drone-australia-photogrammetry-mavic-3-enterprise-matrice-4e-zenmuse-p1-prices',
  'buy-dji-lito-x1-vs-lito-1-australia-price-fly-more-combos-rc-n3-rc-2-batteries',
  'buy-dji-flycart-100-vs-flycart-30-australia-price-delivery-drone-payload-150-kg-limit',
  'buy-dji-mini-3-fly-more-combo-australia-price-dji-rc-battery-sums-vs-mini-4-pro',
  'buy-spray-drone-australia-how-to-choose-dji-agras-t25p-t50-t70p-t100-prices-and-setup-cost',
  'buy-dji-agras-t100-australia-price-setup-cost-spray-drone-149-9-kg-limit-batteries-spreading',
  'buy-dji-matrice-30t-australia-price-worry-free-combos-ip55-thermal-drone-setup-cost',
  'buy-livox-lidar-australia-avia-2-vs-avia-tele-15-mid-70-mid-360s-prices',
  'buy-dji-matrice-4t-australia-price-plus-combo-thermal-enterprise-drone-setup-cost',
  'buy-dji-agras-t70p-australia-price-setup-cost-spray-drone-batteries-charger-spreading',
  'buy-dji-mavic-3t-australia-price-worry-free-combos-thermal-drone-setup-cost',
  'buy-dji-agras-t50-australia-price-setup-cost-spray-drone-batteries-spreading',
  'buy-roof-and-building-inspection-drone-australia-thermal-drones-mavic-3t-matrice-4t-prices',
  'buy-power-line-inspection-drone-australia-thermal-zoom-drones-matrice-4-zenmuse-h30-prices',
  'buy-dji-agras-t25p-australia-price-setup-cost-small-farm-spray-drone',
  'buy-solar-farm-inspection-drone-australia-thermal-drones-mavic-3t-matrice-4t-h30t-prices',
  'buy-orchard-spray-drone-australia-dji-agras-t25p-t50-t70p-t100-tree-crop-prices',
  'buy-thermal-drone-for-livestock-australia-cattle-sheep-counting-strays-prices',
  'buy-dji-agras-spreader-drone-australia-seeding-fertiliser-spreading-systems-compared',
  'buy-search-and-rescue-drone-australia-thermal-drones-matrice-4t-m30t-mavic-3t-prices',
  'buy-lidar-drone-australia-zenmuse-l2-vs-l3-matrice-400-livox-prices',
  'buy-dji-dock-3-vs-dock-2-australia-price-packages-drone-in-a-box',
  'buy-drone-for-weed-spraying-australia-dji-agras-weed-control-setup-cost',
  'how-does-a-thermal-imager-work-thermal-drone-camera-resolution-sensitivity-explained',
  'buy-multispectral-drone-camera-australia-mavic-3m-phantom-4-micasense-prices',
  'buy-dji-zenmuse-h30t-thermal-payload-australia-h30t-vs-h30-prices',
  'buy-dji-agras-batteries-chargers-power-supply-australia-t30-t40-t50-t100',
  'buy-dji-thermal-drone-australia-mavic-3t-vs-matrice-4t-vs-matrice-30t-prices',
  'buy-dji-agras-spray-drone-australia-t25p-vs-t50-vs-t100-prices',
  'black-friday-drone-sale-australia-how-to-buy-a-dji-drone-2026',
  'best-drone-for-sale-australia-2026-buyers-guide',
  'do-i-need-to-register-a-drone-in-australia-casa-rules',
  'thermal-drones-australia-guide',
  'agricultural-drones-weed-control-seeding-crop-monitoring',
  'best-drones-for-beginners-australia',
  'lidar-vs-photogrammetry-drone-mapping-australia',
  'agricultural-spraying-drones-australia-guide'
];

const BY_CATEGORY: Record<string, string[]> = {
  'camera-drones': [
    'buy-dji-mini-5-pro-fly-more-combo-australia-rc-n3-vs-rc-2-vs-plus-price-and-what-each-adds',
    'longest-range-drone-australia-2026-ten-dji-drones-compared-by-video-link-flight-time-and-price',
    'dji-flip-vs-neo-2-which-to-buy-price-flight-time-sensing-and-battery-cost-compared',
    'buy-dji-mavic-4-pro-australia-price-fly-more-combo-battery-hub-sums-mavic-4-pro-vs-mavic-3-pro',
    'which-dji-mini-to-buy-mini-5-pro-vs-mini-4-pro-vs-mini-3-compared-by-price-sensor-and-flight-time',
    'best-fpv-drone-australia-2026-avata-2-avata-360-neo-motion-kits-compared-for-beginners',
    'buy-dji-air-3-australia-price-fly-more-combo-rc-2-battery-sums-air-3-vs-air-3s',
    'best-camera-drone-australia-2026-dji-picks-by-budget-video-travel-and-photography',
    'buy-dji-inspire-3-australia-price-rc-plus-propeller-guard-inspire-3-vs-mavic-4-pro',
    'buy-dji-neo-australia-price-fly-more-combo-motion-fly-more-combo-neo-vs-neo-2',
    'what-is-a-drone-gimbal-1-axis-2-axis-3-axis-explained-which-dji-drones-have-one',
    'buy-cheap-drone-with-camera-australia-dji-drones-from-249-neo-neo-2-mini-4k-mini-3-lito-1-flip',
    'buy-dji-mavic-3-pro-australia-price-fly-more-combos-cine-premium-vs-mavic-4-pro',
    'buy-dji-avata-2-australia-price-fly-smart-vs-fly-more-combo-goggles-n3-vs-goggles-3',
    'buy-dji-lito-x1-vs-lito-1-australia-price-fly-more-combos-rc-n3-rc-2-batteries',
    'buy-dji-mini-3-fly-more-combo-australia-price-dji-rc-battery-sums-vs-mini-4-pro',
    'buy-dji-mavic-australia-mavic-4-pro-vs-mavic-3-pro',
    'best-drones-for-beginners-australia',
    'dji-neo-2-vs-dji-flip-vs-dji-mini-4-pro',
    'dji-avata-360-vs-avata-2-fpv-drone-guide',
    'buy-dji-air-3s-australia-combos-vs-air-3',
    'buy-dji-mini-4k-vs-mini-3-australia-prices',
    'buy-dji-flip-australia-combos-prices-vs-neo-2-mini-4-pro',
    'buy-dji-mini-4-pro-australia-combos-batteries-accessories',
    'black-friday-drone-sale-australia-how-to-buy-a-dji-drone-2026',
    'do-i-need-to-register-a-drone-in-australia-casa-rules',
    'best-drones-for-real-estate-and-aerial-photography',
    'best-drone-for-sale-australia-2026-buyers-guide'
  ],
  'enterprise-drones': [
    'buy-dji-phantom-4-australia-pro-rtk-se-price-multispectral-versions-d-rtk-and-what-to-buy-instead',
    'best-rtk-drone-australia-2026-mavic-3-enterprise-matrice-4e-phantom-4-rtk-zenmuse-p1-compared-with-setup-costs',
    'buy-dji-mavic-3-enterprise-australia-price-worry-free-combos-rtk-mavic-3e-vs-3t-vs-3m',
    'buy-survey-drone-australia-photogrammetry-mavic-3-enterprise-matrice-4e-zenmuse-p1-prices',
    'buy-dji-flycart-100-vs-flycart-30-australia-price-delivery-drone-payload-150-kg-limit',
    'buy-dji-matrice-30t-australia-price-worry-free-combos-ip55-thermal-drone-setup-cost',
    'buy-dji-matrice-4t-australia-price-plus-combo-thermal-enterprise-drone-setup-cost',
    'buy-dji-mavic-3t-australia-price-worry-free-combos-thermal-drone-setup-cost',
    'buy-roof-and-building-inspection-drone-australia-thermal-drones-mavic-3t-matrice-4t-prices',
    'buy-power-line-inspection-drone-australia-thermal-zoom-drones-matrice-4-zenmuse-h30-prices',
    'buy-drone-heat-camera-australia-thermal-drones-payloads',
    'buy-solar-farm-inspection-drone-australia-thermal-drones-mavic-3t-matrice-4t-h30t-prices',
    'buy-thermal-drone-for-livestock-australia-cattle-sheep-counting-strays-prices',
    'buy-search-and-rescue-drone-australia-thermal-drones-matrice-4t-m30t-mavic-3t-prices',
    'buy-dji-dock-3-vs-dock-2-australia-price-packages-drone-in-a-box',
    'buy-lidar-drone-australia-zenmuse-l2-vs-l3-matrice-400-livox-prices',
    'how-does-a-thermal-imager-work-thermal-drone-camera-resolution-sensitivity-explained',
    'buy-dji-zenmuse-h30t-thermal-payload-australia-h30t-vs-h30-prices',
    'buy-dji-thermal-drone-australia-mavic-3t-vs-matrice-4t-vs-matrice-30t-prices',
    'buy-dji-matrice-australia-matrice-4-30-400-compared-by-price',
    'thermal-drones-australia-guide',
    'enterprise-drones-matrice-mavic-3-enterprise-guide',
    'thermal-camera-vs-thermal-drone-infrared-inspections',
    'lidar-vs-photogrammetry-drone-mapping-australia',
    'waterproof-drones-ip-ratings-explained'
  ],
  'cameras-sensors': [
    'buy-livox-lidar-australia-avia-2-vs-avia-tele-15-mid-70-mid-360s-prices',
    'buy-drone-heat-camera-australia-thermal-drones-payloads',
    'buy-lidar-drone-australia-zenmuse-l2-vs-l3-matrice-400-livox-prices',
    'how-does-a-thermal-imager-work-thermal-drone-camera-resolution-sensitivity-explained',
    'buy-dji-zenmuse-h30t-thermal-payload-australia-h30t-vs-h30-prices',
    'buy-multispectral-drone-camera-australia-mavic-3m-phantom-4-micasense-prices',
    'buy-thermal-imaging-camera-australia-flir-vs-dji-thermal-cameras',
    'thermal-drones-australia-guide',
    'thermal-camera-vs-thermal-drone-infrared-inspections',
    'lidar-vs-photogrammetry-drone-mapping-australia',
    'enterprise-drones-matrice-mavic-3-enterprise-guide'
  ],
  'spraying-drones': [
    'buy-spray-drone-australia-how-to-choose-dji-agras-t25p-t50-t70p-t100-prices-and-setup-cost',
    'buy-dji-agras-t100-australia-price-setup-cost-spray-drone-149-9-kg-limit-batteries-spreading',
    'buy-dji-agras-t70p-australia-price-setup-cost-spray-drone-batteries-charger-spreading',
    'buy-dji-agras-t50-australia-price-setup-cost-spray-drone-batteries-spreading',
    'buy-dji-agras-t25p-australia-price-setup-cost-small-farm-spray-drone',
    'buy-orchard-spray-drone-australia-dji-agras-t25p-t50-t70p-t100-tree-crop-prices',
    'buy-dji-agras-spreader-drone-australia-seeding-fertiliser-spreading-systems-compared',
    'buy-drone-for-weed-spraying-australia-dji-agras-weed-control-setup-cost',
    'buy-dji-agras-batteries-chargers-power-supply-australia-t30-t40-t50-t100',
    'buy-multispectral-drone-camera-australia-mavic-3m-phantom-4-micasense-prices',
    'buy-dji-agras-spray-drone-australia-t25p-vs-t50-vs-t100-prices',
    'agricultural-drones-weed-control-seeding-crop-monitoring',
    'agricultural-spraying-drones-australia-guide'
  ],
  batteries: [
    'buy-dji-drone-battery-australia-prices-every-model-cost-per-minute-hubs-and-combo-sums',
    'best-drone-accessories-australia-what-to-buy-first-for-dji-mini-flip-neo-air-and-mavic-with-kit-costs',
    'buy-dji-rc-2-australia-price-rc-2-vs-rc-n3-vs-rc-pro-compatible-drones-and-combo-savings',
    'buy-dji-mini-4-pro-australia-combos-batteries-accessories',
    'dji-drone-battery-charger-propeller-guide',
    'dji-controllers-explained-rc-n3-rc-2-rc-pro',
    'buy-fpv-goggles-australia-dji-goggles-3-vs-n3',
    'dji-neo-2-fly-more-combo-guide',
    'buying-a-new-vs-used-dji-drone-australia'
  ]
};

const BY_SUBCATEGORY: Record<string, string[]> = {
  'DJI Mini & Air': ['buy-dji-mini-5-pro-fly-more-combo-australia-rc-n3-vs-rc-2-vs-plus-price-and-what-each-adds', 'longest-range-drone-australia-2026-ten-dji-drones-compared-by-video-link-flight-time-and-price', 'dji-flip-vs-neo-2-which-to-buy-price-flight-time-sensing-and-battery-cost-compared', 'which-dji-mini-to-buy-mini-5-pro-vs-mini-4-pro-vs-mini-3-compared-by-price-sensor-and-flight-time', 'buy-dji-air-3-australia-price-fly-more-combo-rc-2-battery-sums-air-3-vs-air-3s', 'best-camera-drone-australia-2026-dji-picks-by-budget-video-travel-and-photography', 'what-is-a-drone-gimbal-1-axis-2-axis-3-axis-explained-which-dji-drones-have-one', 'buy-cheap-drone-with-camera-australia-dji-drones-from-249-neo-neo-2-mini-4k-mini-3-lito-1-flip'],
  'DJI Inspire 3': ['buy-dji-inspire-3-australia-price-rc-plus-propeller-guard-inspire-3-vs-mavic-4-pro'],
  'Controllers & Goggles': ['buy-dji-rc-2-australia-price-rc-2-vs-rc-n3-vs-rc-pro-compatible-drones-and-combo-savings'],
  'Drone Batteries': ['buy-dji-drone-battery-australia-prices-every-model-cost-per-minute-hubs-and-combo-sums', 'best-drone-accessories-australia-what-to-buy-first-for-dji-mini-flip-neo-air-and-mavic-with-kit-costs'],
  'Charging Hubs': ['buy-dji-drone-battery-australia-prices-every-model-cost-per-minute-hubs-and-combo-sums'],
  'Propellers & Guards': ['best-drone-accessories-australia-what-to-buy-first-for-dji-mini-flip-neo-air-and-mavic-with-kit-costs'],
  'Filters & Lenses': ['best-drone-accessories-australia-what-to-buy-first-for-dji-mini-flip-neo-air-and-mavic-with-kit-costs'],
  'Bags & Covers': ['best-drone-accessories-australia-what-to-buy-first-for-dji-mini-flip-neo-air-and-mavic-with-kit-costs'],
  'DJI Phantom 4': ['buy-dji-phantom-4-australia-pro-rtk-se-price-multispectral-versions-d-rtk-and-what-to-buy-instead', 'best-rtk-drone-australia-2026-mavic-3-enterprise-matrice-4e-phantom-4-rtk-zenmuse-p1-compared-with-setup-costs'],
  'DJI Lito': ['buy-dji-lito-x1-vs-lito-1-australia-price-fly-more-combos-rc-n3-rc-2-batteries'],
  'Delivery Drones': ['buy-dji-flycart-100-vs-flycart-30-australia-price-delivery-drone-payload-150-kg-limit'],
  'DJI Neo & FPV': ['dji-flip-vs-neo-2-which-to-buy-price-flight-time-sensing-and-battery-cost-compared', 'best-fpv-drone-australia-2026-avata-2-avata-360-neo-motion-kits-compared-for-beginners', 'buy-dji-neo-australia-price-fly-more-combo-motion-fly-more-combo-neo-vs-neo-2', 'what-is-a-drone-gimbal-1-axis-2-axis-3-axis-explained-which-dji-drones-have-one', 'buy-cheap-drone-with-camera-australia-dji-drones-from-249-neo-neo-2-mini-4k-mini-3-lito-1-flip', 'buy-dji-avata-2-australia-price-fly-smart-vs-fly-more-combo-goggles-n3-vs-goggles-3'],
  'DJI Mavic 4': ['longest-range-drone-australia-2026-ten-dji-drones-compared-by-video-link-flight-time-and-price', 'buy-dji-mavic-4-pro-australia-price-fly-more-combo-battery-hub-sums-mavic-4-pro-vs-mavic-3-pro'],
  'DJI Mavic 3': ['what-is-a-drone-gimbal-1-axis-2-axis-3-axis-explained-which-dji-drones-have-one', 'buy-dji-mavic-3-pro-australia-price-fly-more-combos-cine-premium-vs-mavic-4-pro'],
  'DJI Mavic 3 Enterprise': ['best-rtk-drone-australia-2026-mavic-3-enterprise-matrice-4e-phantom-4-rtk-zenmuse-p1-compared-with-setup-costs', 'buy-dji-mavic-3-enterprise-australia-price-worry-free-combos-rtk-mavic-3e-vs-3t-vs-3m'],
  'Thermal Cameras': ['buy-dji-matrice-30t-australia-price-worry-free-combos-ip55-thermal-drone-setup-cost', 'buy-dji-matrice-4t-australia-price-plus-combo-thermal-enterprise-drone-setup-cost', 'buy-dji-mavic-3t-australia-price-worry-free-combos-thermal-drone-setup-cost', 'buy-roof-and-building-inspection-drone-australia-thermal-drones-mavic-3t-matrice-4t-prices', 'buy-power-line-inspection-drone-australia-thermal-zoom-drones-matrice-4-zenmuse-h30-prices', 'buy-drone-heat-camera-australia-thermal-drones-payloads', 'buy-solar-farm-inspection-drone-australia-thermal-drones-mavic-3t-matrice-4t-h30t-prices', 'buy-thermal-drone-for-livestock-australia-cattle-sheep-counting-strays-prices', 'buy-search-and-rescue-drone-australia-thermal-drones-matrice-4t-m30t-mavic-3t-prices', 'how-does-a-thermal-imager-work-thermal-drone-camera-resolution-sensitivity-explained', 'buy-dji-zenmuse-h30t-thermal-payload-australia-h30t-vs-h30-prices', 'buy-dji-thermal-drone-australia-mavic-3t-vs-matrice-4t-vs-matrice-30t-prices', 'buy-thermal-imaging-camera-australia-flir-vs-dji-thermal-cameras', 'thermal-drones-australia-guide', 'thermal-camera-vs-thermal-drone-infrared-inspections'],
  'LiDAR Sensors': ['buy-livox-lidar-australia-avia-2-vs-avia-tele-15-mid-70-mid-360s-prices', 'buy-lidar-drone-australia-zenmuse-l2-vs-l3-matrice-400-livox-prices', 'lidar-vs-photogrammetry-drone-mapping-australia', 'thermal-drones-australia-guide'],
  'DJI Dock': ['buy-dji-dock-3-vs-dock-2-australia-price-packages-drone-in-a-box', 'buy-dji-matrice-australia-matrice-4-30-400-compared-by-price', 'thermal-drones-australia-guide', 'enterprise-drones-matrice-mavic-3-enterprise-guide'],
  'DJI Zenmuse Cameras': ['buy-survey-drone-australia-photogrammetry-mavic-3-enterprise-matrice-4e-zenmuse-p1-prices', 'buy-power-line-inspection-drone-australia-thermal-zoom-drones-matrice-4-zenmuse-h30-prices', 'buy-lidar-drone-australia-zenmuse-l2-vs-l3-matrice-400-livox-prices', 'buy-dji-zenmuse-h30t-thermal-payload-australia-h30t-vs-h30-prices', 'buy-dji-thermal-drone-australia-mavic-3t-vs-matrice-4t-vs-matrice-30t-prices', 'lidar-vs-photogrammetry-drone-mapping-australia'],
  'Spraying Drone Accessories': ['buy-spray-drone-australia-how-to-choose-dji-agras-t25p-t50-t70p-t100-prices-and-setup-cost', 'buy-dji-agras-t100-australia-price-setup-cost-spray-drone-149-9-kg-limit-batteries-spreading', 'buy-dji-agras-t70p-australia-price-setup-cost-spray-drone-batteries-charger-spreading', 'buy-dji-agras-t50-australia-price-setup-cost-spray-drone-batteries-spreading', 'buy-dji-agras-t25p-australia-price-setup-cost-small-farm-spray-drone', 'buy-orchard-spray-drone-australia-dji-agras-t25p-t50-t70p-t100-tree-crop-prices', 'buy-dji-agras-spreader-drone-australia-seeding-fertiliser-spreading-systems-compared', 'buy-dji-agras-batteries-chargers-power-supply-australia-t30-t40-t50-t100', 'buy-dji-agras-spray-drone-australia-t25p-vs-t50-vs-t100-prices', 'agricultural-spraying-drones-australia-guide'],
  'Spraying Drones': ['buy-spray-drone-australia-how-to-choose-dji-agras-t25p-t50-t70p-t100-prices-and-setup-cost', 'buy-dji-agras-t100-australia-price-setup-cost-spray-drone-149-9-kg-limit-batteries-spreading', 'buy-dji-agras-t70p-australia-price-setup-cost-spray-drone-batteries-charger-spreading', 'buy-dji-agras-t50-australia-price-setup-cost-spray-drone-batteries-spreading', 'buy-dji-agras-t25p-australia-price-setup-cost-small-farm-spray-drone', 'buy-orchard-spray-drone-australia-dji-agras-t25p-t50-t70p-t100-tree-crop-prices', 'buy-dji-agras-spreader-drone-australia-seeding-fertiliser-spreading-systems-compared', 'buy-drone-for-weed-spraying-australia-dji-agras-weed-control-setup-cost', 'buy-dji-agras-spray-drone-australia-t25p-vs-t50-vs-t100-prices', 'agricultural-spraying-drones-australia-guide'],
  'Multispectral Cameras': ['buy-dji-phantom-4-australia-pro-rtk-se-price-multispectral-versions-d-rtk-and-what-to-buy-instead', 'buy-drone-for-weed-spraying-australia-dji-agras-weed-control-setup-cost', 'buy-multispectral-drone-camera-australia-mavic-3m-phantom-4-micasense-prices', 'buy-dji-agras-spray-drone-australia-t25p-vs-t50-vs-t100-prices', 'agricultural-drones-weed-control-seeding-crop-monitoring', 'agricultural-spraying-drones-australia-guide']
};

export interface GuideLink {
  slug: string;
  title: string;
}

/** Guides for a page: subcategory picks first, then the category's, de-duplicated; the home list when neither is known. */
export function guidesFor(categoryId?: string, sub?: string): GuideLink[] {
  const slugs = [...(sub ? BY_SUBCATEGORY[sub] ?? [] : []), ...(categoryId ? BY_CATEGORY[categoryId] ?? [] : [])];
  const unique = [...new Set(slugs.length ? slugs : HOME)];
  return unique.flatMap(slug => {
    const post = BLOG_POSTS.find(p => p.slug === slug);
    return post ? [{ slug, title: post.title }] : [];
  });
}
