import { CTA } from 'pumpkin-library';
import { HeaderData } from '../interfaces/atom.interface';
import { getImageDimensions, getImageUrl } from '../utils/content-helper';

export function mapStrapiNavigation(rawData: any[]): CTA[] {
  if (!rawData || !Array.isArray(rawData)) return [];

  return rawData.map((rawItem) => {
    let navIcon = undefined;
    if (rawItem.additionalFields?.iconName) {
      navIcon = {
        name: rawItem.additionalFields.iconName,
        prefix: 'fas',
      };
    }

    const item: CTA = {
      label: rawItem.title,
      href: rawItem.path,
      type: rawItem.type === 'INTERNAL' ? 'internal' : 'external',
      icon: navIcon,
    };

    return item;
  });
}

export function mapHeaderData(rawData: any): { item: HeaderData } | undefined {
  if (!rawData) {
    return undefined;
  }
  const data = rawData.data || rawData;

  return {
    item: {
      logo: getImageUrl(data.logo),
      logoAlt: data.logo.alternativeText,
      logoWidth: getImageDimensions(data.logo).width,
      logoHeight: getImageDimensions(data.logo).height,
      favicon: getImageUrl(data.favicon),
      meta_robots: data.meta_robots,
      seo_image: getImageUrl(data.seo_image),
      seo_description: data.seo_description,
      seo_title: data.seo_title,
      seo_keywords: data.seo_keywords,
    },
  };
}
