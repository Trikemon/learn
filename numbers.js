window.datasets.numbers = (function() {
  const onesEn = ["Zero", "One", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight", "Nine"];
  const teensEn = ["Ten", "Eleven", "Twelve", "Thirteen", "Fourteen", "Fifteen", "Sixteen", "Seventeen", "Eighteen", "Nineteen"];
  const tensEn = ["", "", "Twenty", "Thirty", "Forty", "Fifty", "Sixty", "Seventy", "Eighty", "Ninety"];

  function getEn(n) {
    if (n === 100) return "One Hundred";
    if (n < 10) return onesEn[n];
    if (n < 20) return teensEn[n - 10];
    const t = Math.floor(n / 10), r = n % 10;
    return r === 0 ? tensEn[t] : `${tensEn[t]}-${onesEn[r]}`;
  }

  const list = [];
  for (let i = 1; i <= 100; i++) {
    list.push({ 
      en: getEn(i), 
      vi: String(i),
      icon: "🔢" 
    });
  }
  return list;
})();