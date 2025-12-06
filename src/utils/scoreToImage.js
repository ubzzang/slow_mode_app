export const getImageForScore = (score) => {
  if (score >= 15) return "/img/cuts/good.svg";
  if (score >= 10) return "/img/cuts/soso.svg";
  if (score >= 5) return "/img/cuts/bad.svg";
  if (score >= 0) return "/img/cuts/badbad.svg";
  return "/img/cuts/score_minus.png";
};

export const getCutImages = (daily) => {
  return {
    body: getImageForScore(daily.bodyScore),
    food: getImageForScore(daily.foodScore),
    mind: getImageForScore(daily.mindScore),
    life: getImageForScore(daily.lifeScore),
  };
};
