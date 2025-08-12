export default function parseCount(str) {
  const nums = str.match(/[\d.,Kk]+/);
  if (!nums) return 0;
  let val = nums[0].replace(",", "");
  if (/K$/i.test(val)) return parseFloat(val) * 1000;
  return parseFloat(val);
}

// const labels = raw.map((r) => r.trend);
// const values = raw.map((r) => parseCount(r.tweets_count));
