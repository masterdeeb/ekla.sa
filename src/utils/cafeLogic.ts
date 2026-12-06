import type { MenuCategory, MenuItem, ServingTemp } from '../data/eklaData';
import { WEEKLY_SCHEDULE } from '../data/eklaData';

export interface MenuFilterParams {
  category: 'all' | MenuCategory;
  temp: 'all' | ServingTemp;
  searchQuery: string;
}

export interface CartSelection {
  groupLabel: string;
  choiceId: string;
  choiceLabel: string;
  priceDelta: number;
}

export interface CartItem {
  cartKey: string;
  item: MenuItem;
  quantity: number;
  selections: CartSelection[];
  note?: string;
}

export interface GatheringRecommendation {
  guestRangeLabel: string;
  smallBoxes: number;
  largeBoxes: number;
  coffeeBoxes: number;
  totalPrice: number;
  totalToastPieces: number;
  summaryText: string;
  itemIdsToAdd: Array<{ id: string; quantity: number }>;
}

export interface RiyadhStatus {
  isOpen: boolean;
  todayIndex: number;
  statusLabel: string;
  detailLabel: string;
}

export function normalizeArabicText(input: string): string {
  return input
    .trim()
    .toLowerCase()
    .replace(/[أإآ]/g, 'ا')
    .replace(/ى/g, 'ي')
    .replace(/ة/g, 'ه')
    .replace(/[\u064B-\u065F]/g, '');
}

export function filterMenuItems(items: MenuItem[], params: MenuFilterParams): MenuItem[] {
  const normalizedQuery = normalizeArabicText(params.searchQuery);

  return items.filter((item) => {
    const categoryMatch = params.category === 'all' || item.category === params.category;
    const tempMatch = params.temp === 'all' || item.temp === params.temp;
    if (!categoryMatch || !tempMatch) return false;
    if (!normalizedQuery) return true;

    const haystack = normalizeArabicText(
      `${item.name} ${item.description} ${item.highlightNote ?? ''}`,
    );
    return haystack.includes(normalizedQuery);
  });
}

export function buildCartKey(
  itemId: string,
  selections: CartSelection[],
  note?: string,
): string {
  const selKey = selections
    .map((s) => s.choiceId)
    .sort()
    .join('|');
  const noteKey = (note ?? '').trim();
  return `${itemId}__${selKey}__${noteKey}`;
}

export function getCartLineUnitPrice(cartItem: Pick<CartItem, 'item' | 'selections'>): number {
  const addons = cartItem.selections.reduce((sum, s) => sum + s.priceDelta, 0);
  return cartItem.item.price + addons;
}

export function calculateCartTotals(cartItems: CartItem[]): {
  totalCount: number;
  subtotal: number;
} {
  return cartItems.reduce(
    (acc, entry) => {
      const unitPrice = getCartLineUnitPrice(entry);
      return {
        totalCount: acc.totalCount + entry.quantity,
        subtotal: acc.subtotal + unitPrice * entry.quantity,
      };
    },
    { totalCount: 0, subtotal: 0 },
  );
}

export function formatPickupOrderText(cartItems: CartItem[], customerNote?: string): string {
  if (cartItems.length === 0) return '';
  const { subtotal, totalCount } = calculateCartTotals(cartItems);
  const lines = ['طلب جديد من موقع إكلا EKLA:', ''];

  cartItems.forEach((entry, index) => {
    const unit = getCartLineUnitPrice(entry);
    const lineTotal = unit * entry.quantity;
    const mods = entry.selections
      .filter((s) => s.priceDelta > 0 || !s.choiceId.endsWith('-standard') && !s.choiceId.endsWith('-regular') && !s.choiceId.endsWith('-none'))
      .map((s) => s.choiceLabel)
      .join('، ');
    const modText = mods ? ` (${mods})` : '';
    const noteText = entry.note?.trim() ? ` — ملاحظة: ${entry.note.trim()}` : '';
    lines.push(`${index + 1}. ${entry.item.name} × ${entry.quantity}${modText}${noteText} — ${lineTotal} ر.س`);
  });

  lines.push('');
  lines.push(`إجمالي الأصناف: ${totalCount}`);
  lines.push(`المجموع التقديري: ${subtotal} ر.س`);
  if (customerNote?.trim()) {
    lines.push(`ملاحظات عامة: ${customerNote.trim()}`);
  }
  return lines.join('\n');
}

export type GuestTier = 'small' | 'medium' | 'large' | 'event';

export function getRecommendedGatheringPack(tier: GuestTier): GatheringRecommendation {
  switch (tier) {
    case 'small':
      return {
        guestRangeLabel: '4 – 6 ضيوف',
        smallBoxes: 1,
        largeBoxes: 0,
        coffeeBoxes: 1,
        totalPrice: 150,
        totalToastPieces: 15,
        summaryText: 'علبة فرنش توست صغيرة (15 قطعة) + قهوة الجمعات الساخنة',
        itemIdsToAdd: [
          { id: 'box-french-toast-small', quantity: 1 },
          { id: 'box-gathering-coffee', quantity: 1 },
        ],
      };
    case 'medium':
      return {
        guestRangeLabel: '7 – 12 ضيفاً',
        smallBoxes: 0,
        largeBoxes: 1,
        coffeeBoxes: 1,
        totalPrice: 200,
        totalToastPieces: 25,
        summaryText: 'علبة فرنش توست كبيرة (25 قطعة) + قهوة الجمعات الساخنة',
        itemIdsToAdd: [
          { id: 'box-french-toast-large', quantity: 1 },
          { id: 'box-gathering-coffee', quantity: 1 },
        ],
      };
    case 'large':
      return {
        guestRangeLabel: '13 – 20 ضيفاً',
        smallBoxes: 1,
        largeBoxes: 1,
        coffeeBoxes: 2,
        totalPrice: 350,
        totalToastPieces: 40,
        summaryText: 'علبة كبيرة (25) + علبة صغيرة (15) + عبوتين قهوة جمعات',
        itemIdsToAdd: [
          { id: 'box-french-toast-large', quantity: 1 },
          { id: 'box-french-toast-small', quantity: 1 },
          { id: 'box-gathering-coffee', quantity: 2 },
        ],
      };
    case 'event':
      return {
        guestRangeLabel: 'أكثر من 20 ضيفاً',
        smallBoxes: 0,
        largeBoxes: 2,
        coffeeBoxes: 3,
        totalPrice: 460,
        totalToastPieces: 50,
        summaryText: 'علبتان فرنش توست كبيرة (50 قطعة) + 3 عبوات قهوة جمعات',
        itemIdsToAdd: [
          { id: 'box-french-toast-large', quantity: 2 },
          { id: 'box-gathering-coffee', quantity: 3 },
        ],
      };
  }
}

function formatHourAr(hour24: number, minute: number): string {
  const normalizedHour = hour24 % 24;
  const period = normalizedHour < 12 ? 'ص' : 'م';
  const hour12 = normalizedHour % 12 === 0 ? 12 : normalizedHour % 12;
  const minStr = minute.toString().padStart(2, '0');
  return `${hour12}:${minStr} ${period}`;
}

/**
 * Evaluates EKLA open/closed status in Asia/Riyadh timezone (UTC+3).
 * Properly handles late-night shifts past midnight (e.g., 12:30 AM Thursday belongs to Wednesday's shift).
 */
export function getRiyadhOpenStatus(now: Date = new Date()): RiyadhStatus {
  // Convert to Asia/Riyadh wall clock using UTC+3 offset directly so tests are deterministic across environments
  const riyadhMs = now.getTime() + 3 * 60 * 60 * 1000;
  const riyadhDate = new Date(riyadhMs);
  const currentDay = riyadhDate.getUTCDay(); // 0=Sun..6=Sat
  const currentHour = riyadhDate.getUTCHours();
  const currentMinute = riyadhDate.getUTCMinutes();
  const minutesSinceMidnight = currentHour * 60 + currentMinute;

  // Check yesterday's late-night overflow first (after midnight up to 02:00 AM)
  const prevDayIndex = (currentDay + 6) % 7;
  const prevSchedule = WEEKLY_SCHEDULE[prevDayIndex];
  if (prevSchedule.closeHour > 24) {
    const overflowMinutes = (prevSchedule.closeHour - 24) * 60 + prevSchedule.closeMinute;
    if (minutesSinceMidnight < overflowMinutes) {
      return {
        isOpen: true,
        todayIndex: currentDay,
        statusLabel: 'مفتوح الآن',
        detailLabel: `يستمر العمل حتى ${formatHourAr(prevSchedule.closeHour, prevSchedule.closeMinute)}`,
      };
    }
  }

  const todaySchedule = WEEKLY_SCHEDULE[currentDay];
  const openMinutes = todaySchedule.openHour * 60 + todaySchedule.openMinute;
  const closeMinutes = todaySchedule.closeHour * 60 + todaySchedule.closeMinute;

  if (minutesSinceMidnight >= openMinutes && minutesSinceMidnight < closeMinutes) {
    return {
      isOpen: true,
      todayIndex: currentDay,
      statusLabel: 'مفتوح الآن',
      detailLabel: `يغلق الساعة ${formatHourAr(todaySchedule.closeHour, todaySchedule.closeMinute)}`,
    };
  }

  if (minutesSinceMidnight < openMinutes) {
    return {
      isOpen: false,
      todayIndex: currentDay,
      statusLabel: 'مغلق حالياً',
      detailLabel: `يفتح اليوم الساعة ${formatHourAr(todaySchedule.openHour, todaySchedule.openMinute)}`,
    };
  }

  const nextSchedule = WEEKLY_SCHEDULE[(currentDay + 1) % 7];
  return {
    isOpen: false,
    todayIndex: currentDay,
    statusLabel: 'مغلق حالياً',
    detailLabel: `يفتح ${nextSchedule.dayName} الساعة ${formatHourAr(nextSchedule.openHour, nextSchedule.openMinute)}`,
  };
}
