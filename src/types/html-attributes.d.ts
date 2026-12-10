/**
 * Extra HTML attributes this site puts on its forms, so `astro check` knows them.
 *
 * - `toolname`, `tooldescription`, and `toolparamdescription` are WebMCP's
 *   declarative form attributes: they turn the contact form into an agent tool.
 * - `netlify` and `netlify-honeypot` are read by Netlify Forms at deploy time.
 */
declare namespace astroHTML.JSX {
  interface FormHTMLAttributes {
    toolname?: string | undefined | null;
    tooldescription?: string | undefined | null;
    netlify?: boolean | string | undefined | null;
    'netlify-honeypot'?: string | undefined | null;
  }
  interface InputHTMLAttributes {
    toolparamdescription?: string | undefined | null;
  }
  interface TextareaHTMLAttributes {
    toolparamdescription?: string | undefined | null;
  }
  interface SelectHTMLAttributes {
    toolparamdescription?: string | undefined | null;
  }
}
