import { PortableText } from '@portabletext/react';
import type { PortableTextBlock, PortableTextComponents } from '@portabletext/react';
import { getImageUrl } from '@/lib/sanity';
import type { SanityImage } from '@/types/sanity';

type RichTextImageValue = SanityImage & {
  caption?: string;
};

const components: PortableTextComponents = {
  block: {
    normal: ({ children }) => <p className="rte-paragraph">{children}</p>,
    h2: ({ children }) => <h2 className="rte-h2">{children}</h2>,
    h3: ({ children }) => <h3 className="rte-h3">{children}</h3>,
    blockquote: ({ children }) => <blockquote className="rte-quote">{children}</blockquote>,
  },
  list: {
    bullet: ({ children }) => <ul className="rte-list rte-ul">{children}</ul>,
    number: ({ children }) => <ol className="rte-list rte-ol">{children}</ol>,
  },
  marks: {
    strong: ({ children }) => <strong>{children}</strong>,
    em: ({ children }) => <em>{children}</em>,
    link: ({ children, value }) => {
      const href = typeof value?.href === 'string' ? value.href : '#';
      const external = href.startsWith('http');
      return (
        <a
          href={href}
          className="rte-link"
          target={external ? '_blank' : undefined}
          rel={external ? 'noopener noreferrer' : undefined}
        >
          {children}
        </a>
      );
    },
  },
  types: {
    image: ({ value }: { value: RichTextImageValue }) => {
      const src = getImageUrl(value, { width: 1200 });
      if (!src) return null;
      return (
        <figure className="rte-figure">
          <img src={src} alt={value.caption || 'Thanal report photo'} loading="lazy" />
          {value.caption ? <figcaption>{value.caption}</figcaption> : null}
        </figure>
      );
    },
  },
};

export function RichTextContent({ value }: { value?: PortableTextBlock[] | null }) {
  if (!value || value.length === 0) return null;
  return (
    <div className="rte-body">
      <PortableText value={value} components={components} />
    </div>
  );
}
