interface BusinessAddress {
  street: string;
  city: string;
  region: string;
  postalCode: string;
}

// null hides the address site-wide. Set the new Florida address here once confirmed.
export const businessAddress = null as BusinessAddress | null;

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
