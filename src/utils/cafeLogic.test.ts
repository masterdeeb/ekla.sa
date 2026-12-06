import test from 'node:test';
import assert from 'node:assert/strict';
import { MENU_ITEMS } from '../data/eklaData';
import {
  buildCartKey,
  calculateCartTotals,
  filterMenuItems,
  formatPickupOrderText,
  getRecommendedGatheringPack,
  getRiyadhOpenStatus,
  normalizeArabicText,
  type CartItem,
} from './cafeLogic';

test('normalizeArabicText normalizes hamzas, yaa, and taa marbuta', () => {
  assert.equal(normalizeArabicText('إسبريسو أيسد'), 'اسبريسو ايسد');
  assert.equal(normalizeArabicText('شوكولاتة ساخنة'), 'شوكولاته ساخنه');
  assert.equal(normalizeArabicText('مقهى إكلا'), 'مقهي اكلا');
});

test('filterMenuItems filters by category, temp, and Arabic search query', () => {
  const desserts = filterMenuItems(MENU_ITEMS, {
    category: 'dessert',
    temp: 'all',
    searchQuery: '',
  });
  assert.equal(desserts.length, 12);

  const pecanItems = filterMenuItems(MENU_ITEMS, {
    category: 'all',
    temp: 'all',
    searchQuery: 'بيكان',
  });
  assert.equal(pecanItems.length, 2);
  assert.ok(pecanItems.some((i) => i.id === 'ft-pecan'));
  assert.ok(pecanItems.some((i) => i.id === 'cheesecake-pecan'));

  const icedCoffees = filterMenuItems(MENU_ITEMS, {
    category: 'coffee',
    temp: 'iced',
    searchQuery: '',
  });
  assert.ok(icedCoffees.length >= 8);
  assert.ok(icedCoffees.every((i) => i.category === 'coffee' && i.temp === 'iced'));
});

test('calculateCartTotals accounts for quantity and customization add-ons', () => {
  const matcha = MENU_ITEMS.find((i) => i.id === 'matcha-iced')!;
  const toast = MENU_ITEMS.find((i) => i.id === 'ft-pistachio')!;

  const cart: CartItem[] = [
    {
      cartKey: buildCartKey(matcha.id, [
        {
          groupLabel: 'نوع الحليب',
          choiceId: 'milk-coconut',
          choiceLabel: 'حليب جوز الهند',
          priceDelta: 4,
        },
      ]),
      item: matcha,
      quantity: 2,
      selections: [
        {
          groupLabel: 'نوع الحليب',
          choiceId: 'milk-coconut',
          choiceLabel: 'حليب جوز الهند',
          priceDelta: 4,
        },
      ],
    },
    {
      cartKey: buildCartKey(toast.id, []),
      item: toast,
      quantity: 1,
      selections: [],
    },
  ];

  // Matcha (23 + 4) * 2 = 54, Toast 33 * 1 = 33 => 87 SAR, 3 items
  const totals = calculateCartTotals(cart);
  assert.equal(totals.totalCount, 3);
  assert.equal(totals.subtotal, 87);

  const summary = formatPickupOrderText(cart, 'بدون سكر إضافي');
  assert.ok(summary.includes('ماتشا × 2 (حليب جوز الهند) — 54 ر.س'));
  assert.ok(summary.includes('فرنش توست بالفستق × 1 — 33 ر.س'));
  assert.ok(summary.includes('87 ر.س'));
  assert.ok(summary.includes('بدون سكر إضافي'));
});

test('getRecommendedGatheringPack returns accurate piece counts and pricing', () => {
  const small = getRecommendedGatheringPack('small');
  assert.equal(small.totalToastPieces, 15);
  assert.equal(small.totalPrice, 150);

  const large = getRecommendedGatheringPack('large');
  assert.equal(large.totalToastPieces, 40);
  assert.equal(large.totalPrice, 350);
});

test('getRiyadhOpenStatus handles Riyadh UTC+3 hours and post-midnight shifts', () => {
  // Wednesday 10:00 AM Riyadh = 07:00 UTC on 2026-12-09 (Wednesday)
  const wedMorning = new Date('2026-12-09T07:00:00Z');
  const wedStatus = getRiyadhOpenStatus(wedMorning);
  assert.equal(wedStatus.isOpen, true);
  assert.equal(wedStatus.todayIndex, 3);
  assert.equal(wedStatus.statusLabel, 'مفتوح الآن');

  // Thursday 00:30 AM Riyadh = Wednesday 21:30 UTC (still open from Wednesday shift until 1:00 AM)
  const thuAfterMidnight = new Date('2026-12-09T21:30:00Z');
  const thuMidnightStatus = getRiyadhOpenStatus(thuAfterMidnight);
  assert.equal(thuMidnightStatus.isOpen, true);
  assert.equal(thuMidnightStatus.todayIndex, 4);

  // Friday 10:00 AM Riyadh = 07:00 UTC on 2026-12-11 (Friday opens at 12:00 PM)
  const friMorning = new Date('2026-12-11T07:00:00Z');
  const friStatus = getRiyadhOpenStatus(friMorning);
  assert.equal(friStatus.isOpen, false);
  assert.equal(friStatus.todayIndex, 5);
  assert.equal(friStatus.statusLabel, 'مغلق حالياً');
  assert.ok(friStatus.detailLabel.includes('12:00 م'));
});
