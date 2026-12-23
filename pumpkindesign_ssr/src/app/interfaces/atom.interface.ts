export interface HeaderData {
  logo: string | undefined;
  logoAlt: string;
  logoWidth?: number;
  logoHeight?: number;
  favicon: string | undefined;
  seo_title?: string;
  seo_description?: string;
  seo_keywords?: string;
  seo_image?: string;
  meta_robots?: string;
}

export interface HeaderWrapper {
  item: HeaderData;
}
export interface Icon {
  name: string;
  prefix?: string;
  color?: string;
}

export interface TextBlock {
  subline: string;
  richtext: string;
  headline: string;
  centered: boolean;
  format: 'H1' | 'H2' | 'H3' | 'H4' | 'H5' | 'H6';
}

export interface Image {
  src: string;
  alt: string;
}
