export const fareRules = {
  baseDistanceBands: [
    { max: 2, fare: 10 },
    { max: 5, fare: 20 },
    { max: 10, fare: 30 },
    { max: 999, fare: 40 },
  ],
  discounts: {
    regular: 0,
    student: 0.2,
    senior: 0.3,
  },
}
