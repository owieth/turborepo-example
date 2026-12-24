import type { MetaRecord } from 'nextra';

const meta: MetaRecord = {
  // The navbar logo links to the index page. Its pagination would skip the
  // first page, because hidden pages are not part of the page order.
  index: { display: 'hidden', theme: { pagination: false } },
  'getting-started': '',
  'make-it-yours': '',
  'ui-components': '',
  architecture: '',
  deployment: '',
};

export default meta;
