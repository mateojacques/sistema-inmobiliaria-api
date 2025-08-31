import type { Schema, Struct } from '@strapi/strapi';

export interface PropAddress extends Struct.ComponentSchema {
  collectionName: 'components_prop_addresses';
  info: {
    displayName: 'address';
  };
  attributes: {
    city: Schema.Attribute.String;
    coordinates: Schema.Attribute.String;
    county: Schema.Attribute.String;
    floor: Schema.Attribute.Integer;
    intersection_1: Schema.Attribute.String;
    intersection_2: Schema.Attribute.String;
    neighborhood: Schema.Attribute.String;
    number: Schema.Attribute.Integer;
    province: Schema.Attribute.String;
    street_name: Schema.Attribute.String;
  };
}

export interface PropDetails extends Struct.ComponentSchema {
  collectionName: 'components_prop_details';
  info: {
    displayName: 'details';
  };
  attributes: {
    ambients: Schema.Attribute.Integer;
    balcony: Schema.Attribute.Integer &
      Schema.Attribute.SetMinMax<
        {
          min: 0;
        },
        number
      >;
    bathrooms: Schema.Attribute.Integer &
      Schema.Attribute.SetMinMax<
        {
          min: 0;
        },
        number
      >;
    bedrooms: Schema.Attribute.Integer &
      Schema.Attribute.SetMinMax<
        {
          min: 0;
        },
        number
      >;
    dining_room: Schema.Attribute.Integer &
      Schema.Attribute.SetMinMax<
        {
          min: 0;
        },
        number
      >;
    garages: Schema.Attribute.Integer &
      Schema.Attribute.SetMinMax<
        {
          min: 0;
        },
        number
      >;
    kitchen: Schema.Attribute.Integer &
      Schema.Attribute.SetMinMax<
        {
          min: 0;
        },
        number
      >;
    kitchen_dining_room: Schema.Attribute.Integer &
      Schema.Attribute.SetMinMax<
        {
          min: 0;
        },
        number
      >;
    laundry: Schema.Attribute.Integer &
      Schema.Attribute.SetMinMax<
        {
          min: 0;
        },
        number
      >;
    living: Schema.Attribute.Integer &
      Schema.Attribute.SetMinMax<
        {
          min: 0;
        },
        number
      >;
    living_dining_room: Schema.Attribute.Integer &
      Schema.Attribute.SetMinMax<
        {
          min: 0;
        },
        number
      >;
    location: Schema.Attribute.Enumeration<['frente', 'fondo', 'null']>;
    observations: Schema.Attribute.Text &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 500;
      }>;
    pet_friendly: Schema.Attribute.Enumeration<['si', 'no', 'null']> &
      Schema.Attribute.DefaultTo<'null'>;
    private_neighborhood: Schema.Attribute.Enumeration<['si', 'no', 'null']>;
    restroom: Schema.Attribute.Integer &
      Schema.Attribute.SetMinMax<
        {
          min: 0;
        },
        number
      >;
    rooftop: Schema.Attribute.Integer &
      Schema.Attribute.SetMinMax<
        {
          min: 0;
        },
        number
      >;
    storefront: Schema.Attribute.Enumeration<['si', 'no']>;
    toilette: Schema.Attribute.Integer &
      Schema.Attribute.SetMinMax<
        {
          min: 0;
        },
        number
      >;
    visibility: Schema.Attribute.Enumeration<['calle', 'interno', 'null']>;
    yard: Schema.Attribute.Integer &
      Schema.Attribute.SetMinMax<
        {
          min: 0;
        },
        number
      >;
  };
}

export interface PropMeasurement extends Struct.ComponentSchema {
  collectionName: 'components_prop_measurements';
  info: {
    displayName: 'measurement';
  };
  attributes: {
    amount: Schema.Attribute.Decimal;
    unit: Schema.Attribute.Enumeration<['m', 'm2']>;
  };
}

export interface PropPrice extends Struct.ComponentSchema {
  collectionName: 'components_prop_prices';
  info: {
    displayName: 'price';
  };
  attributes: {
    amount: Schema.Attribute.Integer;
    currency: Schema.Attribute.Enumeration<['USD', 'ARS']>;
  };
}

export interface PropRoomPicture extends Struct.ComponentSchema {
  collectionName: 'components_prop_room_pictures';
  info: {
    displayName: 'room_picture';
  };
  attributes: {
    image: Schema.Attribute.Media<'images' | 'files'>;
    room_index: Schema.Attribute.Integer;
    room_type: Schema.Attribute.String;
  };
}

export interface PropSurface extends Struct.ComponentSchema {
  collectionName: 'components_prop_surfaces';
  info: {
    displayName: 'surface';
  };
  attributes: {
    background: Schema.Attribute.Component<'prop.measurement', false>;
    balcony: Schema.Attribute.Component<'prop.measurement', false>;
    bathroom: Schema.Attribute.Component<'prop.measurement', false>;
    bedroom: Schema.Attribute.Component<'prop.measurement', false>;
    covered: Schema.Attribute.Component<'prop.measurement', false>;
    dining_room: Schema.Attribute.Component<'prop.measurement', false>;
    front: Schema.Attribute.Component<'prop.measurement', false>;
    height: Schema.Attribute.Component<'prop.measurement', false>;
    kitchen: Schema.Attribute.Component<'prop.measurement', false>;
    kitchen_dining_room: Schema.Attribute.Component<'prop.measurement', false>;
    lateral_1: Schema.Attribute.Component<'prop.measurement', false>;
    lateral_2: Schema.Attribute.Component<'prop.measurement', false>;
    laundry: Schema.Attribute.Component<'prop.measurement', false>;
    living: Schema.Attribute.Component<'prop.measurement', false>;
    living_dining_room: Schema.Attribute.Component<'prop.measurement', false>;
    restroom: Schema.Attribute.Component<'prop.measurement', false>;
    rooftop: Schema.Attribute.Component<'prop.measurement', false>;
    toilette: Schema.Attribute.Component<'prop.measurement', false>;
    total: Schema.Attribute.Component<'prop.measurement', false>;
    uncovered: Schema.Attribute.Component<'prop.measurement', false>;
    yard: Schema.Attribute.Component<'prop.measurement', false>;
  };
}

export interface UserRole extends Struct.ComponentSchema {
  collectionName: 'components_user_roles';
  info: {
    displayName: 'role';
  };
  attributes: {
    type: Schema.Attribute.Enumeration<
      ['owner', 'admin', 'editor', 'property_owner']
    >;
  };
}

declare module '@strapi/strapi' {
  export module Public {
    export interface ComponentSchemas {
      'prop.address': PropAddress;
      'prop.details': PropDetails;
      'prop.measurement': PropMeasurement;
      'prop.price': PropPrice;
      'prop.room-picture': PropRoomPicture;
      'prop.surface': PropSurface;
      'user.role': UserRole;
    }
  }
}
