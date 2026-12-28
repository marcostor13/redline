interface BusinessAddress {
  street: string;
  city: string;
  region: string;
  postalCode: string;
}

// null hides the address site-wide. The quote email footer in admin/src/lib/email.ts repeats it.
export const businessAddress = {
  street: '7905 Cloverfield Circle',
  city: 'Boca Raton',
  region: 'FL',
  postalCode: '33433',
} as BusinessAddress | null;

export const postalAddressSchema = businessAddress
  ? {
      address: {
        '@type': 'PostalAddress',
        streetAddress: businessAddress.street,
        addressLocality: businessAddress.city,
        addressRegion: businessAddress.region,
        postalCode: businessAddress.postalCode,
        addressCountry: 'US',
      },
    }
  : {};
