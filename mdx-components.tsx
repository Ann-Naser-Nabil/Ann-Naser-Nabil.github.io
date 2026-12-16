import type { MDXComponents } from 'mdx/types';

export function useMDXComponents(components: MDXComponents): MDXComponents {
  return {
    p: (props) => (
      <p className="text-base leading-7 text-ink-2 text-pretty" {...props} />
    ),
    li: (props) => <li className="text-base leading-7 text-ink-2" {...props} />,
    strong: (props) => <strong className="font-semibold text-ink" {...props} />,
    h1: ({ children }) => <h1 className="t-item text-2xl">{children}</h1>,
    a: (props) => <a className="ac-link" {...props} />,
    ...components,
  };
}
