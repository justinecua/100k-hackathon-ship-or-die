const SMALLEST_GIFT_SCALE = 0.55

export const getGiftScale = (scale) => Math.max(1, SMALLEST_GIFT_SCALE / scale)
