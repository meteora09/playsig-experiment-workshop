// Statsig custom events use stable action names and plain metadata keys.
const categoryNames = {
  hotel: '호텔/리조트', pension: '펜션/풀빌라', leisure: '국내레저',
  ticket: 'PLAYSIG 티켓', flight: '항공', global: '해외숙소',
  tour: '해외투어티켓', transport: '국내교통',
};
const present = fields => Object.fromEntries(Object.entries(fields).filter(([, value]) => value !== undefined && value !== null && value !== ''));
const wrap = (name, fields = {}) => ({eventType: name, properties: present(fields)});
const baseProduct = product => ({
  property_id: product.id,
  property_name: product.title,
  category_id: product.category,
  category_name: categoryNames[product.category],
  city_name: product.region,
});

export function searchTag(keyword, category) {
  if (!keyword?.trim()) return null;
  return wrap('search_performed', {keyword: keyword.trim(), category_name: categoryNames[category]});
}

export function detailTag(product) {
  if (product.category === 'flight') return wrap('product_detail_viewed', baseProduct(product));
  if (product.category === 'transport') return wrap('product_detail_viewed', {
    category_id: product.category,
    category_name: categoryNames[product.category],
    property_price: product.price,
  });
  return wrap('product_detail_viewed', {
    ...baseProduct(product),
    property_price: product.price,
    subcategory: product.genre,
  });
}

export function favoriteTag(product, wasFavorite) {
  if (product.category === 'ticket') {
    return wasFavorite
      ? wrap('favorite_removed', {property_id: product.id, property_name: product.title})
      : wrap('favorite_added', {...baseProduct(product), subcategory: product.genre});
  }
  if (wasFavorite) return wrap('favorite_removed', baseProduct(product));
  if (['flight', 'transport'].includes(product.category)) return null;
  return wrap('favorite_added', baseProduct(product));
}

export function cartIntroTag(items) {
  const distinctCategories = [...new Set(items.map(item => item.category))];
  return wrap('cart_viewed', {
    cart_amount: items.reduce((sum, item) => sum + item.price * item.quantity, 0),
    cart_category: distinctCategories.length === 1 ? categoryNames[distinctCategories[0]] : undefined,
    cart_category_cnt: distinctCategories.length,
  });
}

export function checkoutIntroTags(items, date, guests) {
  return items.filter(Boolean).map(item => {
    if (item.category === 'flight') return wrap('checkout_started', {...baseProduct(item), departure_date: date, cust_count: guests});
    if (item.category === 'ticket') return wrap('checkout_started', {
      ...baseProduct(item), check_in_date: date, subcategory: item.genre,
    });
    return wrap('checkout_started', {
      item_id: item.id,
      item_name: item.title,
      category_id: item.category,
      reserve_price: item.price * item.quantity,
      check_in_date: date,
    });
  });
}

export function bookingCompleteTags(items, booking) {
  return items.filter(Boolean).map(item => {
    const common = {
      composite_order_id: booking.id,
      paid_amount: item.price * item.quantity,
      cust_count: booking.guests,
    };
    if (item.category === 'flight') return wrap('booking_completed', {...common, ...baseProduct(item), departure_date: booking.date});
    return wrap('booking_completed', {
      ...common,
      ...baseProduct(item),
      item_id: item.id,
      item_name: item.title,
      check_in_date: booking.date,
    });
  });
}

export function signupTag(joinDate) {
  return wrap('signup_completed', {join_date: joinDate});
}
